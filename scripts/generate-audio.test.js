import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { generateAudio } from './generate-audio.js';
import { vocabularyAudioId } from '../src/vocabulary-audio.js';

const courses = [
  {
    id: 'course',
    language: 'Swahili',
    units: [{ lessons: [{ id: 'lesson', audio: { text: 'Habari!' } }] }],
  },
];
const id = 'course--lesson';
let root;
let fetchSpeech;

beforeEach(async () => {
  root = await mkdtemp(path.join(os.tmpdir(), 'lugha-audio-test-'));
  await mkdir(path.join(root, 'src'));
  await writeFile(path.join(root, 'src', 'audio-manifest.json'), '{}\n');
  await writeFile(
    path.join(root, 'src', 'listening-audio.json'),
    JSON.stringify({ [id]: [{ voice: 'coral', text: 'Habari!' }] }),
  );
  fetchSpeech = vi.fn(async () => new Response('recording'));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

function run(options = {}) {
  return generateAudio({
    root,
    courses,
    apiKey: 'test-key',
    fetchSpeech,
    log: () => {},
    ...options,
  });
}

describe('audio generation', () => {
  it('saves each recording and skips it on subsequent runs, including without a key', async () => {
    await run();
    await run({ apiKey: undefined });
    expect(fetchSpeech).toHaveBeenCalledTimes(1);
    expect(await readFile(path.join(root, 'public', 'audio', `${id}.mp3`), 'utf8')).toBe(
      'recording',
    );
    expect(
      JSON.parse(await readFile(path.join(root, 'src', 'audio-manifest.json'), 'utf8')),
    ).toEqual({
      [id]: { text: 'Habari!', segments: [{ voice: 'coral', text: 'Habari!' }] },
    });
  });

  it('generates again only when a transcript changes', async () => {
    await run();
    const updatedCourses = [
      { ...courses[0], units: [{ lessons: [{ id: 'lesson', audio: { text: 'Jambo!' } }] }] },
    ];
    await writeFile(
      path.join(root, 'src', 'listening-audio.json'),
      JSON.stringify({ [id]: [{ voice: 'coral', text: 'Jambo!' }] }),
    );
    await run({ courses: updatedCourses });
    await run({ courses: updatedCourses });
    expect(fetchSpeech).toHaveBeenCalledTimes(2);
  });

  it('regenerates when a listening voice changes', async () => {
    await run();
    await writeFile(
      path.join(root, 'src', 'listening-audio.json'),
      JSON.stringify({ [id]: [{ voice: 'onyx', text: 'Habari!' }] }),
    );
    await run();
    expect(fetchSpeech).toHaveBeenCalledTimes(2);
    expect(JSON.parse(fetchSpeech.mock.calls[1][1].body).voice).toBe('onyx');
  });

  it('generates each distinct vocabulary example once per language and reuses it', async () => {
    const example = { text: 'maharagwe / maharage', en: 'beans' };
    const withExamples = [
      {
        ...courses[0],
        units: [
          {
            lessons: [
              { id: 'one', explanation: [{ examples: [example, example] }] },
              { id: 'two', explanation: [{ examples: [example] }] },
            ],
          },
        ],
      },
      {
        id: 'italian',
        language: 'Italian',
        units: [{ lessons: [{ explanation: [{ examples: [example] }] }] }],
      },
    ];
    await run({ courses: withExamples });
    await run({ courses: withExamples, apiKey: undefined });
    expect(fetchSpeech).toHaveBeenCalledTimes(2);
    expect(JSON.parse(fetchSpeech.mock.calls[0][1].body).input).toBe('maharagwe, maharage');
    const manifest = JSON.parse(
      await readFile(path.join(root, 'src', 'audio-manifest.json'), 'utf8'),
    );
    for (const item of withExamples) {
      const vocabularyId = vocabularyAudioId(item.id, 'maharagwe, maharage');
      expect(manifest[vocabularyId]).toBe('maharagwe, maharage');
      expect(
        await readFile(path.join(root, 'public', 'audio', `${vocabularyId}.mp3`), 'utf8'),
      ).toBe('recording');
    }
  });

  it('does not retry a request with an unknown outcome', async () => {
    fetchSpeech.mockRejectedValueOnce(new Error('Connection lost'));
    await expect(run()).rejects.toThrow('Connection lost');
    await expect(run()).rejects.toThrow('may have been charged');
    expect(fetchSpeech).toHaveBeenCalledTimes(1);
  });

  it('recovers saved audio without another request, even with force', async () => {
    const segments = [{ voice: 'coral', text: 'Habari!' }];
    await writeFile(
      path.join(root, '.audio-generation.pending.json'),
      JSON.stringify({
        id,
        text: 'Habari!',
        language: 'Swahili',
        segments,
        manifestValue: { text: 'Habari!', segments },
        completed: 0,
        awaiting: true,
      }),
    );
    await writeFile(path.join(root, '.audio-generation.pending.mp3'), 'saved recording');
    await run({ force: true });
    expect(fetchSpeech).not.toHaveBeenCalled();
    expect(await readFile(path.join(root, 'public', 'audio', `${id}.mp3`), 'utf8')).toBe(
      'saved recording',
    );
    expect(
      JSON.parse(await readFile(path.join(root, 'src', 'audio-manifest.json'), 'utf8')),
    ).toEqual({
      [id]: { text: 'Habari!', segments },
    });
  });

  it('uses the configured voice for each turn and combines them into one recording', async () => {
    const segments = [
      { speaker: 'Asha', voice: 'coral', text: 'Habari?' },
      { speaker: 'Musa', voice: 'onyx', text: 'Nzuri!' },
    ];
    const dialogueCourses = [
      {
        ...courses[0],
        units: [{ lessons: [{ id: 'lesson', audio: { text: 'Asha: Habari?\nMusa: Nzuri!' } }] }],
      },
    ];
    await writeFile(
      path.join(root, 'src', 'listening-audio.json'),
      JSON.stringify({ [id]: segments }),
    );
    fetchSpeech.mockImplementation(
      async (_url, request) => new Response(JSON.parse(request.body).voice),
    );
    const merge = async (parts, output) => {
      const recordings = await Promise.all(parts.map((part) => readFile(part, 'utf8')));
      await writeFile(output, recordings.join('|'));
    };
    await run({ courses: dialogueCourses, merge });
    expect(fetchSpeech.mock.calls.map((call) => JSON.parse(call[1].body))).toEqual([
      expect.objectContaining({ voice: 'coral', input: 'Habari?' }),
      expect.objectContaining({ voice: 'onyx', input: 'Nzuri!' }),
    ]);
    expect(await readFile(path.join(root, 'public', 'audio', `${id}.mp3`), 'utf8')).toBe(
      'coral|onyx',
    );
    await run({ courses: dialogueCourses, merge, apiKey: undefined });
    expect(fetchSpeech).toHaveBeenCalledTimes(2);
  });

  it('rejects mismatched transcripts and speakers sharing a voice before requesting audio', async () => {
    const segments = [
      { speaker: 'Asha', voice: 'coral', text: 'Habari?' },
      { speaker: 'Musa', voice: 'coral', text: 'Nzuri!' },
    ];
    await writeFile(
      path.join(root, 'src', 'listening-audio.json'),
      JSON.stringify({ [id]: segments }),
    );
    await expect(run()).rejects.toThrow('do not match the transcript');
    const dialogueCourses = [
      {
        ...courses[0],
        units: [{ lessons: [{ id: 'lesson', audio: { text: 'Asha: Habari? Musa: Nzuri!' } }] }],
      },
    ];
    await expect(run({ courses: dialogueCourses })).rejects.toThrow(
      'Speakers must have different voices',
    );
    expect(fetchSpeech).not.toHaveBeenCalled();
  });

  it('resumes after a later turn fails without requesting earlier turns again', async () => {
    const segments = [
      { speaker: 'Asha', voice: 'coral', text: 'Habari?' },
      { speaker: 'Musa', voice: 'onyx', text: 'Nzuri!' },
    ];
    const dialogueCourses = [
      {
        ...courses[0],
        units: [{ lessons: [{ id: 'lesson', audio: { text: 'Asha: Habari? Musa: Nzuri!' } }] }],
      },
    ];
    await writeFile(
      path.join(root, 'src', 'listening-audio.json'),
      JSON.stringify({ [id]: segments }),
    );
    fetchSpeech.mockRejectedValueOnce(new Error('Connection lost'));
    await expect(run({ courses: dialogueCourses, merge: vi.fn() })).rejects.toThrow(
      'Connection lost',
    );
    await writeFile(path.join(root, '.audio-generation.pending.mp3'), 'saved first turn');
    const merge = async (parts, output) => {
      const recordings = await Promise.all(parts.map((part) => readFile(part, 'utf8')));
      await writeFile(output, recordings.join('|'));
    };
    await run({ courses: dialogueCourses, merge, force: true });
    expect(fetchSpeech).toHaveBeenCalledTimes(2);
    expect(JSON.parse(fetchSpeech.mock.calls[1][1].body).voice).toBe('onyx');
    expect(await readFile(path.join(root, 'public', 'audio', `${id}.mp3`), 'utf8')).toBe(
      'saved first turn|recording',
    );
  });

  it('refuses concurrent runs before sending requests', async () => {
    await mkdir(path.join(root, '.audio-generation.lock'));
    await expect(run()).rejects.toThrow('already running');
    expect(fetchSpeech).not.toHaveBeenCalled();
  });
});
