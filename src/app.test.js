import { expect, it, vi } from 'vitest';
import { initApp } from './app.js';
import { course, courses } from './content/index.js';
import { exerciseKey, storageKey } from './progress.js';

it('checks answers, persists progress, and supports offline and listening lessons', () => {
  vi.stubGlobal('scrollTo', vi.fn());
  localStorage.clear();
  const unit = course.units.find((item) => item.id === 'unit-1');
  const lesson = unit.lessons[0];
  const exercise = lesson.exercises[0];
  window.location.hash = `#/lesson/${lesson.id}`;
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector('#app');
  initApp(root);

  let form = root.querySelector('form[data-exercise]');
  const radios = [...form.querySelectorAll('input[type="radio"]')];
  radios.find((radio) => radio.value !== exercise.answer).checked = true;
  form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(form.querySelector('.feedback').textContent).toContain('Not quite');
  expect(form.querySelector('.feedback').textContent).toContain(exercise.explanation);
  expect(form.querySelector('.feedback').textContent).not.toContain('..');
  expect(form.querySelector('.exercise-status').textContent).toContain('Completed');
  expect(JSON.parse(localStorage.getItem(storageKey(course.id))).completed).toContain(
    exerciseKey(lesson.id, exercise.id),
  );

  radios.find((radio) => radio.value === exercise.answer).checked = true;
  form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(form.querySelector('.feedback').textContent).toContain('Nicely done');
  expect(JSON.parse(localStorage.getItem(storageKey(course.id))).completed).toContain(
    exerciseKey(lesson.id, exercise.id),
  );

  window.location.hash = '#/';
  window.dispatchEvent(new Event('hashchange'));
  expect(root.querySelector('.hero h1').textContent).toContain(`Learn ${course.language}`);
  expect(root.querySelector('.journey-stats').textContent).toContain(
    `${course.units.reduce((count, item) => count + item.lessons.length, 0)} lessons`,
  );
  expect(root.querySelector('.page-intro').textContent).not.toContain('Karibu');
  expect(root.querySelector('.hero').textContent).not.toContain('Habari');
  window.location.hash = `#/lesson/${lesson.id}`;
  window.dispatchEvent(new Event('hashchange'));
  form = root.querySelector('form[data-exercise]');
  expect(form.querySelector('.exercise-status').textContent).toContain('Completed');

  const reading = unit.lessons.find((item) => item.skill === 'Reading');
  window.location.hash = `#/lesson/${reading.id}`;
  window.dispatchEvent(new Event('hashchange'));
  const sentence = root.querySelector('[data-exercise="u1-reading-full-introduction"]');
  sentence.querySelector('input').value = 'NAITWA AMANI.';
  sentence.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(sentence.querySelector('.feedback').textContent).toContain('Nicely done');

  const speaking = unit.lessons.find((item) => item.skill === 'Speaking');
  window.location.hash = `#/lesson/${speaking.id}`;
  window.dispatchEvent(new Event('hashchange'));
  root.querySelector('[data-continue]').click();
  expect(JSON.parse(localStorage.getItem(storageKey(course.id))).completed).toContain(
    exerciseKey(speaking.id, speaking.exercises[0].id),
  );
  expect(root.querySelector('[data-continue]').disabled).toBe(true);

  const listening = unit.lessons.find((item) => item.skill === 'Listening');
  window.location.hash = `#/lesson/${listening.id}`;
  window.dispatchEvent(new Event('hashchange'));
  expect(root.querySelector('audio').getAttribute('src')).toContain(
    `audio/${course.id}--${listening.id}.mp3`,
  );
  expect(root.querySelector('.transcript').textContent).toContain(listening.audio.text);

  const originalTranscript = listening.audio.text;
  try {
    listening.audio.text = `${originalTranscript} Changed.`;
    window.dispatchEvent(new Event('hashchange'));
    expect(root.querySelector('[data-speech]').disabled).toBe(true);
    expect(root.querySelector('[data-speech-status]').textContent).toContain('No Swahili voice');
    expect(root.querySelector('.transcript').textContent).toContain(listening.audio.text);
  } finally {
    listening.audio.text = originalTranscript;
  }

  courses.push({ ...course, id: 'example-course', language: 'Example', localName: 'Example' });
  window.location.hash = '#/';
  window.dispatchEvent(new Event('hashchange'));
  const selector = root.querySelector('[data-course-select]');
  selector.value = 'example-course';
  selector.dispatchEvent(new Event('change', { bubbles: true }));
  expect(root.querySelector('.section-count').textContent).toContain('EXAMPLE');
  expect(root.querySelector('.journey-stats').textContent).toContain('0 of');
  expect(localStorage.getItem(storageKey('example-course'))).toBeNull();
  expect(JSON.parse(localStorage.getItem(storageKey(course.id))).completed).toContain(
    exerciseKey(lesson.id, exercise.id),
  );
  window.history.replaceState(null, '', `?course=${course.id}#/`);
  window.dispatchEvent(new PopStateEvent('popstate'));
  expect(root.querySelector('.section-count').textContent).toContain('SWAHILI');
  expect(root.querySelector('.journey-stats').textContent).toContain('3 of');
  courses.pop();

  for (const addedUnit of course.units.filter((item) => ['unit-6', 'unit-7'].includes(item.id))) {
    for (const addedLesson of addedUnit.lessons) {
      window.location.hash = `#/lesson/${addedLesson.id}`;
      window.dispatchEvent(new Event('hashchange'));
      expect(root.querySelector('.detail-heading h1').textContent).toContain(addedLesson.title);
      if (addedLesson.audio) {
        expect(root.querySelector('.transcript').textContent).toContain(addedLesson.audio.text);
        expect(root.querySelector('[data-speech]')).not.toBeNull();
      }
    }
    window.location.hash = `#/summary/${addedUnit.id}`;
    window.dispatchEvent(new Event('hashchange'));
    expect(root.textContent).toContain(addedUnit.summary.title);
    window.location.hash = `#/exam/${addedUnit.id}`;
    window.dispatchEvent(new Event('hashchange'));
    expect(root.textContent).toContain(addedUnit.exam.title);
  }

  window.location.hash = '#/lesson/unit-7-numbers-vocabulary';
  window.dispatchEvent(new Event('hashchange'));
  const price = root.querySelector('[data-exercise="unit-7-number-2500"]');
  price.querySelector('input').value = '2500';
  price.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(price.querySelector('.feedback').textContent).toContain('Nicely done');
  expect(JSON.parse(localStorage.getItem(storageKey(course.id))).completed).toContain(
    exerciseKey('unit-7-numbers-vocabulary', 'unit-7-number-2500'),
  );
});
