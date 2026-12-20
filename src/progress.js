export const STORAGE_KEY = 'lugha-progress-v1';

export function storageKey(courseId) {
  return courseId ? `${STORAGE_KEY}:${courseId}` : STORAGE_KEY;
}

export function exerciseKey(activityId, exerciseId) {
  return `${activityId}:${exerciseId}`;
}

export function loadProgress(getStorage, courseId) {
  try {
    const saved = getStorage().getItem(storageKey(courseId));
    if (saved === null) return { completed: new Set(), warning: '' };
    const data = JSON.parse(saved);
    if (
      data.version !== 1 ||
      !Array.isArray(data.completed) ||
      !data.completed.every((item) => typeof item === 'string')
    ) {
      throw new Error('Unrecognized progress format');
    }
    return { completed: new Set(data.completed), warning: '' };
  } catch {
    return {
      completed: new Set(),
      warning: 'Your saved progress could not be read. Browser storage may be unavailable.',
    };
  }
}

export function saveProgress(getStorage, completed, courseId) {
  try {
    getStorage().setItem(
      storageKey(courseId),
      JSON.stringify({ version: 1, completed: [...completed] }),
    );
    return '';
  } catch {
    return 'Progress cannot be saved on this browser. Your work may be lost when you leave.';
  }
}

export function normalizeAnswer(value) {
  return value
    .normalize('NFC')
    .trim()
    .toLocaleLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.!?…]+$/u, '');
}

export function isCorrect(exercise, response) {
  if (typeof response !== 'string' || !response.trim()) return false;
  if (exercise.type === 'choice') return response === exercise.answer;
  if (exercise.type === 'boolean') return response === String(exercise.answer);
  if (exercise.type === 'text') {
    return exercise.answer.some((answer) => normalizeAnswer(answer) === normalizeAnswer(response));
  }
  return false;
}

export function activityProgress(activity, completed) {
  return {
    done: activity.exercises.filter((exercise) =>
      completed.has(exerciseKey(activity.id, exercise.id)),
    ).length,
    total: activity.exercises.length,
  };
}
