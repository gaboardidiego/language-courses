import { copyFile, mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { courses } from '../src/content/index.js';
import { vocabularyAudioId, vocabularyAudioText } from '../src/vocabulary-audio.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function fileExists(file) {
  try {
    return (await stat(file)).isFile();
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

export async function generateAudio({
  root,
  courses,
  apiKey,
  force = false,
  fetchSpeech = fetch,
  log = console.log,
}) {
  const audioDirectory = path.join(root, 'public', 'audio');
  const manifestPath = path.join(root, 'src', 'audio-manifest.json');
  const lockPath = path.join(root, '.audio-generation.lock');
  const pendingPath = path.join(root, '.audio-generation.pending.json');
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
    await mkdir(audioDirectory, { recursive: true });

    async function finishPending(pending) {
      if (!/^[a-z0-9-]+$/.test(pending.id) || typeof pending.text !== 'string') {
        throw new Error('Invalid pending audio record. See the README before retrying.');
      }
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
    }

    let recovered;
    if (await fileExists(pendingPath)) {
      const pending = JSON.parse(await readFile(pendingPath, 'utf8'));
      await finishPending(pending);
      recovered = pending;
      log(`Recovered audio from a previous run: ${pending.id}`);
    } else {
      await rm(stagedPath, { force: true });
    }

    const listeningLessons = courses.flatMap((course) =>
      course.units.flatMap((unit) =>
        unit.lessons
          .filter((lesson) => lesson.audio)
          .map((lesson) => ({
            course,
            audioId: `${course.id}--${lesson.id}`,
            text: lesson.audio.text,
          })),
      ),
    );
    const vocabulary = new Map();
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
              vocabulary.set(audioId, { course, audioId, text });
            }
          }
        }
      }
    }
    for (const { course, audioId, text } of [...listeningLessons, ...vocabulary.values()]) {
      if (!/^[a-z0-9-]+$/.test(audioId)) throw new Error(`Invalid audio ID: ${audioId}`);
      const file = path.join(audioDirectory, `${audioId}.mp3`);
      const alreadyCurrent = (await fileExists(file)) && manifest[audioId] === text;
      if (alreadyCurrent && (!force || (recovered?.id === audioId && recovered.text === text))) {
        log(`Already up to date: ${audioId}`);
        continue;
      }
      if (!apiKey) {
        throw new Error('Set OPENAI_API_KEY before generating audio. See the README.');
      }
      await writeFile(pendingPath, JSON.stringify({ id: audioId, text }), {
        flag: 'wx',
      });
      log(`Generating audio: ${audioId}`);
      const response = await fetchSpeech('https://api.openai.com/v1/audio/speech', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini-tts',
          voice: 'coral',
          input: text,
          instructions: `Speak clearly and naturally in ${course.language}, at a measured pace for beginners.`,
          response_format: 'mp3',
        }),
        signal: AbortSignal.timeout(120_000),
      });
      if (!response.ok) {
        const detail = (await response.text()).replaceAll(apiKey, '[redacted]');
        throw new Error(`OpenAI returned HTTP ${response.status}: ${detail}`);
      }
      const audio = Buffer.from(await response.arrayBuffer());
      if (audio.length === 0) throw new Error(`OpenAI returned empty audio for ${audioId}`);
      await writeFile(stagedTemp, audio);
      await rename(stagedTemp, stagedPath);
      await finishPending({ id: audioId, text });
    }
    log('Audio is ready. Commit the MP3 files and src/audio-manifest.json to publish it.');
  } finally {
    await rm(lockPath, { recursive: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const apiKey = process.env.OPENAI_API_KEY;
  try {
    await generateAudio({ root, courses, apiKey, force: process.argv.includes('--force') });
  } catch (error) {
    const message = apiKey ? error.message.replaceAll(apiKey, '[redacted]') : error.message;
    console.error(`Audio generation failed: ${message}`);
    if (await fileExists(path.join(root, '.audio-generation.pending.json'))) {
      console.error('A request may have been charged. See the README before retrying.');
    }
    process.exitCode = 1;
  }
}
