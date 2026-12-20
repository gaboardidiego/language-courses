import { execFile } from 'node:child_process';
import { copyFile, mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { courses } from '../src/content/index.js';
import { vocabularyAudioId, vocabularyAudioText } from '../src/vocabulary-audio.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const runCommand = promisify(execFile);

async function fileExists(file) {
  try {
    return (await stat(file)).isFile();
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

async function combineAudio(parts, output) {
  if (parts.length === 1) {
    await copyFile(parts[0], output);
    return;
  }
  const inputs = parts.flatMap((part) => ['-i', part]);
  const filters = parts.map((_, index) =>
    index === parts.length - 1
      ? `[${index}:a]anull[a${index}]`
      : `[${index}:a]apad=pad_dur=0.25[a${index}]`,
  );
  filters.push(
    `${parts.map((_, index) => `[a${index}]`).join('')}concat=n=${parts.length}:v=0:a=1[out]`,
  );
  await runCommand('ffmpeg', [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    ...inputs,
    '-filter_complex',
    filters.join(';'),
    '-map',
    '[out]',
    '-codec:a',
    'libmp3lame',
    '-f',
    'mp3',
    output,
  ]);
}

export function validateSegments(id, text, segments) {
  if (
    !Array.isArray(segments) ||
    segments.length === 0 ||
    segments.some(
      (segment) =>
        !segment ||
        typeof segment.text !== 'string' ||
        !segment.text.trim() ||
        typeof segment.voice !== 'string' ||
        !segment.voice.trim() ||
        (segment.speaker !== undefined &&
          (typeof segment.speaker !== 'string' || !segment.speaker.trim())),
    )
  ) {
    throw new Error(`Invalid listening segments: ${id}`);
  }
  const transcript = segments
    .map(({ speaker, text: part }) => `${speaker ? `${speaker}: ` : ''}${part}`)
    .join(' ');
  const normalize = (value) => value.trim().replace(/\s+/g, ' ');
  if (normalize(transcript) !== normalize(text)) {
    throw new Error(`Listening segments do not match the transcript: ${id}`);
  }
  const voices = new Map();
  for (const { speaker, voice } of segments) {
    if (speaker && voices.has(speaker) && voices.get(speaker) !== voice) {
      throw new Error(`Inconsistent voice for ${speaker}: ${id}`);
    }
    if (speaker) voices.set(speaker, voice);
  }
  if (voices.size > 1 && new Set(voices.values()).size !== voices.size) {
    throw new Error(`Speakers must have different voices: ${id}`);
  }
}

export async function generateAudio({
  root,
  courses,
  apiKey,
  force = false,
  listeningOnly = false,
  fetchSpeech = fetch,
  merge = combineAudio,
  log = console.log,
}) {
  const audioDirectory = path.join(root, 'public', 'audio');
  const manifestPath = path.join(root, 'src', 'audio-manifest.json');
  const lockPath = path.join(root, '.audio-generation.lock');
  const pendingPath = path.join(root, '.audio-generation.pending.json');
  const pendingTemp = `${pendingPath}.tmp`;
  const partsPath = path.join(root, '.audio-generation.parts');
  const stagedPath = path.join(root, '.audio-generation.pending.mp3');
  const stagedTemp = `${stagedPath}.tmp`;
  const audioTemp = path.join(root, '.audio-generation.audio.tmp');
  const manifestTemp = path.join(root, '.audio-generation.manifest.tmp');

  try {
    await mkdir(lockPath);
  } catch (error) {
    if (error.code === 'EEXIST') {
      throw new Error(
        'Audio generation is already running or its lock was left behind. See the README before removing the lock.',
        { cause: error },
      );
    }
    throw error;
  }

  try {
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    const listeningAudio = JSON.parse(
      await readFile(path.join(root, 'src', 'listening-audio.json'), 'utf8'),
    );
    await mkdir(audioDirectory, { recursive: true });

    const listeningLessons = courses.flatMap((course) =>
      course.units.flatMap((unit) =>
        unit.lessons
          .filter((lesson) => lesson.audio)
          .map((lesson) => {
            const audioId = `${course.id}--${lesson.id}`;
            const segments = listeningAudio[audioId];
            validateSegments(audioId, lesson.audio.text, segments);
            return {
              course,
              audioId,
              text: lesson.audio.text,
              segments,
              manifestValue: { text: lesson.audio.text, segments },
            };
          }),
      ),
    );
    const vocabulary = new Map();
    if (!listeningOnly) {
      for (const course of courses) {
        for (const unit of course.units) {
          for (const lesson of unit.lessons) {
            for (const block of lesson.explanation ?? []) {
              for (const example of block.examples ?? []) {
                const text = vocabularyAudioText(example);
                const audioId = vocabularyAudioId(course.id, text);
                if (vocabulary.has(audioId) && vocabulary.get(audioId).text !== text) {
                  throw new Error(`Vocabulary audio ID collision: ${audioId}`);
                }
                vocabulary.set(audioId, {
                  course,
                  audioId,
                  text,
                  segments: [{ voice: 'coral', text }],
                  manifestValue: text,
                });
              }
            }
          }
        }
      }
    }

    async function savePending(pending) {
      await writeFile(pendingTemp, JSON.stringify(pending));
      await rename(pendingTemp, pendingPath);
    }

    async function finishPending(pending) {
      if (!/^[a-z0-9-]+$/.test(pending.id) || typeof pending.text !== 'string') {
        throw new Error('Invalid pending audio record. See the README before retrying.');
      }
      // Recover requests made by the previous single-response generator.
      if (!pending.segments) {
        if (!(await fileExists(stagedPath)) || (await stat(stagedPath)).size === 0) {
          throw new Error(
            `The previous request for ${pending.id} may have been charged, but its audio was not saved. See the README before retrying.`,
          );
        }
        await copyFile(stagedPath, audioTemp);
        await rename(audioTemp, path.join(audioDirectory, `${pending.id}.mp3`));
        manifest[pending.id] = pending.text;
        await writeFile(manifestTemp, `${JSON.stringify(manifest, null, 2)}\n`);
        await rename(manifestTemp, manifestPath);
        await rm(pendingPath);
        await rm(stagedPath);
        return;
      }
      if (
        !Array.isArray(pending.segments) ||
        pending.segments.length === 0 ||
        !Number.isInteger(pending.completed) ||
        pending.completed < 0 ||
        pending.completed > pending.segments.length ||
        typeof pending.awaiting !== 'boolean'
      ) {
        throw new Error('Invalid pending audio record. See the README before retrying.');
      }
      await mkdir(partsPath, { recursive: true });
      while (pending.completed < pending.segments.length) {
        const index = pending.completed;
        const part = path.join(partsPath, `${index}.mp3`);
        if (pending.awaiting) {
          if (await fileExists(stagedPath)) await rename(stagedPath, part);
          if (!(await fileExists(part)) || (await stat(part)).size === 0) {
            throw new Error(
              `The previous request for ${pending.id} segment ${index + 1} may have been charged, but its audio was not saved. See the README before retrying.`,
            );
          }
        } else {
          if (!apiKey)
            throw new Error('Set OPENAI_API_KEY before generating audio. See the README.');
          pending.awaiting = true;
          await savePending(pending);
          const segment = pending.segments[index];
          log(`Generating audio: ${pending.id} (${index + 1}/${pending.segments.length})`);
          const response = await fetchSpeech('https://api.openai.com/v1/audio/speech', {
            method: 'POST',
            headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: 'gpt-4o-mini-tts',
              voice: segment.voice,
              input: segment.text,
              instructions: `Speak clearly and naturally in ${pending.language}, at a measured pace for beginners.`,
              response_format: 'mp3',
            }),
            signal: AbortSignal.timeout(120_000),
          });
          if (!response.ok) {
            const detail = (await response.text()).replaceAll(apiKey, '[redacted]');
            throw new Error(`OpenAI returned HTTP ${response.status}: ${detail}`);
          }
          const audio = Buffer.from(await response.arrayBuffer());
          if (audio.length === 0) throw new Error(`OpenAI returned empty audio for ${pending.id}`);
          await writeFile(stagedTemp, audio);
          await rename(stagedTemp, stagedPath);
          await rename(stagedPath, part);
        }
        pending.completed += 1;
        pending.awaiting = false;
        await savePending(pending);
      }
      const parts = pending.segments.map((_, index) => path.join(partsPath, `${index}.mp3`));
      await merge(parts, audioTemp);
      await rename(audioTemp, path.join(audioDirectory, `${pending.id}.mp3`));
      manifest[pending.id] = pending.manifestValue;
      await writeFile(manifestTemp, `${JSON.stringify(manifest, null, 2)}\n`);
      await rename(manifestTemp, manifestPath);
      await rm(pendingPath);
      await rm(partsPath, { recursive: true, force: true });
    }

    let recovered;
    if (await fileExists(pendingPath)) {
      recovered = JSON.parse(await readFile(pendingPath, 'utf8'));
      await finishPending(recovered);
      log(`Recovered audio from a previous run: ${recovered.id}`);
    } else {
      await rm(stagedPath, { force: true });
      await rm(partsPath, { recursive: true, force: true });
    }

    for (const { course, audioId, text, segments, manifestValue } of [
      ...listeningLessons,
      ...vocabulary.values(),
    ]) {
      if (!/^[a-z0-9-]+$/.test(audioId)) throw new Error(`Invalid audio ID: ${audioId}`);
      const file = path.join(audioDirectory, `${audioId}.mp3`);
      const alreadyCurrent =
        (await fileExists(file)) &&
        JSON.stringify(manifest[audioId]) === JSON.stringify(manifestValue);
      if (
        alreadyCurrent &&
        (!force ||
          (recovered?.id === audioId &&
            JSON.stringify(recovered.manifestValue) === JSON.stringify(manifestValue)))
      ) {
        log(`Already up to date: ${audioId}`);
        continue;
      }
      if (!apiKey) throw new Error('Set OPENAI_API_KEY before generating audio. See the README.');
      if (segments.length > 1 && merge === combineAudio) {
        await runCommand('ffmpeg', ['-version']);
      }
      const pending = {
        id: audioId,
        text,
        language: course.language,
        segments,
        manifestValue,
        completed: 0,
        awaiting: false,
      };
      await savePending(pending);
      await finishPending(pending);
    }
    log('Audio is ready. Commit the MP3 files and src/audio-manifest.json to publish it.');
  } finally {
    await rm(lockPath, { recursive: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const apiKey = process.env.OPENAI_API_KEY;
  try {
    await generateAudio({
      root,
      courses,
      apiKey,
      force: process.argv.includes('--force'),
      listeningOnly: process.argv.includes('--listening-only'),
    });
  } catch (error) {
    const message = apiKey ? error.message.replaceAll(apiKey, '[redacted]') : error.message;
    console.error(`Audio generation failed: ${message}`);
    if (await fileExists(path.join(root, '.audio-generation.pending.json'))) {
      console.error('A request may have been charged. See the README before retrying.');
    }
    process.exitCode = 1;
  }
}
