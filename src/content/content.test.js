import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import audioManifest from '../audio-manifest.json';
import listeningAudio from '../listening-audio.json';
import { validateSegments } from '../../scripts/generate-audio.js';
import { courses } from './index.js';
import { vocabularyAudioId, vocabularyAudioText } from '../vocabulary-audio.js';

describe('course content', () => {
  it.each(courses)(
    '$language has a usable, uniquely identified path with all five skills and review materials',
    (course) => {
      const ids = new Set();
      const skills = new Set();
      for (const unit of course.units) {
        expect(unit.lessons.length).toBeGreaterThan(0);
        expect(unit.summary.points.length).toBeGreaterThan(0);
        expect(unit.exam.exercises.length).toBeGreaterThan(0);
        for (const activity of [...unit.lessons, unit.exam]) {
          expect(ids.has(activity.id)).toBe(false);
          ids.add(activity.id);
          expect(activity.exercises.length).toBeGreaterThan(0);
          const exerciseIds = new Set();
          for (const exercise of activity.exercises) {
            expect(exerciseIds.has(exercise.id)).toBe(false);
            exerciseIds.add(exercise.id);
            expect(exercise.prompt.trim()).not.toBe('');
            expect(['choice', 'boolean', 'text', 'continue']).toContain(exercise.type);
            if (exercise.type !== 'continue') {
              expect(exercise.explanation.trim()).not.toBe('');
              if (exercise.type === 'choice') expect(exercise.options).toContain(exercise.answer);
              if (exercise.type === 'boolean') expect(typeof exercise.answer).toBe('boolean');
              if (exercise.type === 'text') {
                expect(exercise.answer.length).toBeGreaterThan(0);
                expect(
                  exercise.answer.every((answer) => typeof answer === 'string' && answer.trim()),
                ).toBe(true);
              }
            }
          }
        }
        for (const lesson of unit.lessons) {
          skills.add(lesson.skill);
          expect(lesson.explanation.length).toBeGreaterThan(0);
          for (const block of lesson.explanation) {
            expect(block.heading.trim()).not.toBe('');
            expect(block.body.trim()).not.toBe('');
            for (const example of block.examples ?? []) {
              expect(example.text.trim()).not.toBe('');
              expect(example.en.trim()).not.toBe('');
            }
          }
          if (lesson.skill === 'Listening') {
            expect(lesson.audio.text.trim()).not.toBe('');
            expect(lesson.audio.translation.trim()).not.toBe('');
          }
          if (lesson.skill === 'Writing' || lesson.skill === 'Speaking') {
            expect(lesson.exercises.every((exercise) => exercise.type === 'continue')).toBe(true);
          }
        }
      }
      expect(skills).toEqual(
        new Set(['Vocabulary', 'Reading', 'Listening', 'Speaking', 'Writing']),
      );
    },
  );

  it('only publishes recordings that have a matching lesson and audio file', () => {
    const audioIds = new Set(
      courses.flatMap((item) =>
        item.units.flatMap((unit) =>
          unit.lessons.filter((lesson) => lesson.audio).map((lesson) => `${item.id}--${lesson.id}`),
        ),
      ),
    );
    const vocabulary = new Map();
    for (const course of courses) {
      for (const unit of course.units) {
        for (const lesson of unit.lessons) {
          for (const block of lesson.explanation) {
            for (const example of block.examples ?? []) {
              const text = vocabularyAudioText(example);
              const id = vocabularyAudioId(course.id, text);
              expect(vocabulary.has(id) && vocabulary.get(id) !== text).toBe(false);
              vocabulary.set(id, text);
              audioIds.add(id);
            }
          }
        }
      }
    }
    for (const [id, recording] of Object.entries(audioManifest)) {
      expect(audioIds.has(id)).toBe(true);
      expect(typeof (typeof recording === 'string' ? recording : recording.text)).toBe('string');
      expect(existsSync(`public/audio/${id}.mp3`)).toBe(true);
    }
  });

  it('defines matching voice turns for every listening transcript', () => {
    const ids = new Set();
    for (const course of courses) {
      for (const unit of course.units) {
        for (const lesson of unit.lessons.filter((item) => item.audio)) {
          const id = `${course.id}--${lesson.id}`;
          ids.add(id);
          expect(() => validateSegments(id, lesson.audio.text, listeningAudio[id])).not.toThrow();
        }
      }
    }
    expect(new Set(Object.keys(listeningAudio))).toEqual(ids);
  });
});
