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
      [id]: 'Habari!',
    });
  });

  it('generates again only when a transcript changes', async () => {
    await run();
    const updatedCourses = [
      { ...courses[0], units: [{ lessons: [{ id: 'lesson', audio: { text: 'Jambo!' } }] }] },
    ];
    await run({ courses: updatedCourses });
    await run({ courses: updatedCourses });
    expect(fetchSpeech).toHaveBeenCalledTimes(2);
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
    await writeFile(
      path.join(root, '.audio-generation.pending.json'),
      JSON.stringify({ id, text: 'Habari!' }),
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
      [id]: 'Habari!',
    });
  });

  it('refuses concurrent runs before sending requests', async () => {
    await mkdir(path.join(root, '.audio-generation.lock'));
    await expect(run()).rejects.toThrow('already running');
    expect(fetchSpeech).not.toHaveBeenCalled();
  });
});
