import { describe, expect, it } from 'vitest';
import {
  activityProgress,
  exerciseKey,
  isCorrect,
  loadProgress,
  saveProgress,
  STORAGE_KEY,
} from './progress.js';

describe('answer checking', () => {
  it('checks choices and booleans without treating missing answers as false', () => {
    expect(isCorrect({ type: 'choice', answer: 'maji' }, 'maji')).toBe(true);
    expect(isCorrect({ type: 'choice', answer: 'maji' }, 'chai')).toBe(false);
    expect(isCorrect({ type: 'boolean', answer: false }, null)).toBe(false);
    expect(isCorrect({ type: 'boolean', answer: false }, 'false')).toBe(true);
  });

  it('accepts provided text variants without ignoring meaningful differences', () => {
    const exercise = { type: 'text', answer: ['habari za asubuhi', 'habari'] };
    expect(isCorrect(exercise, '  HABARI  za asubuhi? ')).toBe(true);
    expect(isCorrect(exercise, 'habari')).toBe(true);
    expect(isCorrect(exercise, 'habari za jioni')).toBe(false);
  });
});

describe('progress persistence', () => {
  it('round-trips completed exercises and calculates activity progress', () => {
    const storage = {
      value: null,
      getItem() {
        return this.value;
      },
      setItem(key, value) {
        expect(key).toBe(STORAGE_KEY);
        this.value = value;
      },
    };
    const completed = new Set([exerciseKey('lesson', 'question-1')]);
    expect(saveProgress(() => storage, completed)).toBe('');
    expect(loadProgress(() => storage).completed).toEqual(completed);
    expect(
      activityProgress(
        { id: 'lesson', exercises: [{ id: 'question-1' }, { id: 'question-2' }] },
        completed,
      ),
    ).toEqual({ done: 1, total: 2 });
  });

  it('surfaces corrupt data and unavailable storage', () => {
    const corrupt = loadProgress(() => ({ getItem: () => '{not json' }));
    expect(corrupt.warning).toMatch(/could not be read/i);
    expect(corrupt.completed.size).toBe(0);
    const unavailable = () => {
      throw new Error('blocked');
    };
    expect(loadProgress(unavailable).warning).toMatch(/could not be read/i);
    expect(saveProgress(unavailable, new Set())).toMatch(/cannot be saved/i);
  });
});
