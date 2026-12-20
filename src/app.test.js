import { expect, it, vi } from 'vitest';
import { initApp } from './app.js';
import { course, courses, italianCourse } from './content/index.js';
import { exerciseKey, storageKey } from './progress.js';
import audioManifest from './audio-manifest.json';
import { vocabularyAudioId, vocabularyAudioText } from './vocabulary-audio.js';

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
        expect(root.querySelector('audio').getAttribute('src')).toContain(
          `audio/${course.id}--${addedLesson.id}.mp3`,
        );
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

it('opens a language chooser and navigates to either course', () => {
  vi.stubGlobal('scrollTo', vi.fn());
  window.history.replaceState(null, '', '/');
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector('#app');
  initApp(root);

  expect(root.querySelector('h1').textContent).toContain('Choose your language');
  for (const item of courses) {
    const link = root.querySelector(`[data-select-course="${item.id}"]`);
    expect(link.textContent).toContain(item.language);
    expect(link.getAttribute('href')).toBe(`?course=${item.id}#/`);
  }

  root.querySelector(`[data-select-course="${course.id}"]`).click();
  expect(root.querySelector('.hero h1').textContent).toContain('Learn Swahili');
  expect(new URLSearchParams(location.search).get('course')).toBe(course.id);

  window.location.hash = '#/languages';
  window.dispatchEvent(new Event('hashchange'));
  expect(root.querySelector('h1').textContent).toContain('Choose your language');
  root.querySelector(`[data-select-course="${italianCourse.id}"]`).click();
  expect(root.querySelector('.hero h1').textContent).toContain('Learn Italian');
  expect(new URLSearchParams(location.search).get('course')).toBe(italianCourse.id);
  expect(root.querySelector('.all-languages-link').getAttribute('href')).toBe('#/languages');

  window.history.replaceState(null, '', '/#/languages');
  window.dispatchEvent(new PopStateEvent('popstate'));
  expect(root.querySelector('h1').textContent).toContain('Choose your language');
});

it('navigates the Italian course and keeps its progress separate', () => {
  vi.stubGlobal('scrollTo', vi.fn());
  localStorage.clear();
  const swahiliProgress = { version: 1, completed: ['existing:exercise'] };
  localStorage.setItem(storageKey(course.id), JSON.stringify(swahiliProgress));
  window.history.replaceState(null, '', `?course=${course.id}#/`);
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector('#app');
  initApp(root);

  const selector = root.querySelector('[data-course-select]');
  selector.value = italianCourse.id;
  selector.dispatchEvent(new Event('change', { bubbles: true }));
  expect(root.querySelector('.hero h1').textContent).toContain('Learn Italian');
  expect(root.querySelector('.journey-stats').textContent).toContain('0 of');
  expect(new URLSearchParams(location.search).get('course')).toBe(italianCourse.id);

  for (const unit of italianCourse.units) {
    for (const lesson of unit.lessons) {
      window.location.hash = `#/lesson/${lesson.id}`;
      window.dispatchEvent(new Event('hashchange'));
      expect(root.querySelector('.detail-heading h1').textContent).toContain(lesson.title);
      if (lesson.audio) {
        expect(root.querySelector('.transcript').textContent).toContain(lesson.audio.text);
        expect(root.querySelector('.transcript [lang="it"]')).not.toBeNull();
        expect(root.querySelector('audio').getAttribute('src')).toContain(
          `audio/${italianCourse.id}--${lesson.id}.mp3`,
        );
      }
    }
    window.location.hash = `#/summary/${unit.id}`;
    window.dispatchEvent(new Event('hashchange'));
    expect(root.textContent).toContain(unit.summary.title);
    window.location.hash = `#/exam/${unit.id}`;
    window.dispatchEvent(new Event('hashchange'));
    expect(root.textContent).toContain(unit.exam.title);
  }

  const lesson = italianCourse.units[0].lessons.find((item) =>
    item.exercises.some((exercise) => exercise.type === 'choice'),
  );
  const exercise = lesson.exercises.find((item) => item.type === 'choice');
  window.location.hash = `#/lesson/${lesson.id}`;
  window.dispatchEvent(new Event('hashchange'));
  const form = root.querySelector(`form[data-exercise="${exercise.id}"]`);
  [...form.querySelectorAll('input')].find((input) => input.value === exercise.answer).checked =
    true;
  form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(form.querySelector('.feedback').textContent).toContain('Nicely done');
  expect(JSON.parse(localStorage.getItem(storageKey(italianCourse.id))).completed).toContain(
    exerciseKey(lesson.id, exercise.id),
  );
  expect(JSON.parse(localStorage.getItem(storageKey(course.id)))).toEqual(swahiliProgress);

  const listening = italianCourse.units[0].lessons.find((item) => item.audio);
  const originalTranscript = listening.audio.text;
  const speak = vi.fn();
  vi.stubGlobal('speechSynthesis', {
    cancel: vi.fn(),
    getVoices: () => [{ lang: 'sw-KE' }, { lang: 'it-IT' }],
    speak,
  });
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      constructor(text) {
        this.text = text;
      }
    },
  );
  try {
    listening.audio.text = `${originalTranscript} Changed.`;
    window.location.hash = `#/lesson/${listening.id}`;
    window.dispatchEvent(new Event('hashchange'));
    expect(root.querySelector('[data-speech-status]').textContent).toContain('Italian voice');
    root.querySelector('[data-speech]').click();
    expect(speak.mock.calls[0][0].lang).toBe('it-IT');
    expect(speak.mock.calls[0][0].text).toBe(listening.audio.text);
  } finally {
    listening.audio.text = originalTranscript;
  }
});

it('offers playback for every lesson example in both courses', () => {
  vi.stubGlobal('scrollTo', vi.fn());
  vi.stubGlobal('speechSynthesis', {
    cancel: vi.fn(),
    getVoices: () => [{ lang: 'sw-KE' }, { lang: 'it-IT' }],
    addEventListener: vi.fn(),
    speak: vi.fn(),
  });
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector('#app');
  window.history.replaceState(null, '', `?course=${course.id}#/`);
  initApp(root);
  for (const item of [course, italianCourse]) {
    window.history.replaceState(null, '', `?course=${item.id}#/`);
    window.dispatchEvent(new PopStateEvent('popstate'));
    for (const unit of item.units) {
      for (const lesson of unit.lessons) {
        window.history.replaceState(null, '', `?course=${item.id}#/lesson/${lesson.id}`);
        window.dispatchEvent(new Event('hashchange'));
        const examples = lesson.explanation.flatMap((block) => block.examples ?? []);
        const buttons = [...root.querySelectorAll('[data-vocabulary-audio]')];
        expect(buttons).toHaveLength(examples.length);
        for (const [index, example] of examples.entries()) {
          expect(buttons[index].dataset.vocabularyText).toBe(vocabularyAudioText(example));
          expect(buttons[index].disabled).toBe(false);
        }
      }
    }
  }
  vi.unstubAllGlobals();
  vi.stubGlobal('scrollTo', vi.fn());
}, 15000);

it('plays a saved vocabulary recording and falls back to the matching device voice', async () => {
  const example = italianCourse.units[0].lessons[0].explanation[0].examples[0];
  const text = vocabularyAudioText(example);
  const id = vocabularyAudioId(italianCourse.id, text);
  const speak = vi.fn();
  const play = vi.fn().mockResolvedValue(undefined);
  const pause = vi.fn();
  let voices = [];
  const audio = vi.fn(function (src) {
    this.src = src;
    this.play = play;
    this.pause = pause;
  });
  vi.stubGlobal('scrollTo', vi.fn());
  vi.stubGlobal('Audio', audio);
  vi.stubGlobal('speechSynthesis', {
    cancel: vi.fn(),
    getVoices: () => voices,
    addEventListener: vi.fn(),
    speak,
  });
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      constructor(value) {
        this.text = value;
      }
    },
  );
  window.history.replaceState(null, '', `?course=${italianCourse.id}#/lesson/it-unit-0-vocabulary`);
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector('#app');
  try {
    audioManifest[id] = text;
    initApp(root);
    root.querySelector(`[data-vocabulary-audio="${id}"]`).click();
    expect(audio).toHaveBeenCalledWith(expect.stringContaining(`audio/${id}.mp3`));
    expect(play).toHaveBeenCalledOnce();
    expect(speak).not.toHaveBeenCalled();

    play.mockRejectedValueOnce(new Error('Playback failed'));
    root.querySelector(`[data-vocabulary-audio="${id}"]`).click();
    await Promise.resolve();
    expect(root.querySelector('[data-vocabulary-status]').textContent).toContain(
      'could not be played',
    );

    voices = [{ lang: 'sw-KE' }, { lang: 'it-IT' }];
    delete audioManifest[id];
    window.dispatchEvent(new Event('hashchange'));
    root.querySelector(`[data-vocabulary-audio="${id}"]`).click();
    expect(pause).toHaveBeenCalled();
    expect(speak.mock.calls[0][0].text).toBe(text);
    expect(speak.mock.calls[0][0].lang).toBe('it-IT');

    globalThis.speechSynthesis.getVoices = () => [];
    window.dispatchEvent(new Event('hashchange'));
    expect(root.querySelector(`[data-vocabulary-audio="${id}"]`).disabled).toBe(true);
    expect(root.querySelector('[data-vocabulary-status]').textContent).toContain(
      'no Italian voice',
    );
  } finally {
    delete audioManifest[id];
    vi.unstubAllGlobals();
    vi.stubGlobal('scrollTo', vi.fn());
  }
});
