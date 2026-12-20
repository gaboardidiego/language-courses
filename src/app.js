import { courses } from './content/index.js';
import audioManifest from './audio-manifest.json';
import listeningAudio from './listening-audio.json';
import { vocabularyAudioId, vocabularyAudioText } from './vocabulary-audio.js';
import {
  activityProgress,
  exerciseKey,
  isCorrect,
  loadProgress,
  saveProgress,
} from './progress.js';

let course = courses[0];

const icons = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  head: '<path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v6H6a2 2 0 0 1-2-2zm16 0h-3v6h1a2 2 0 0 0 2-2z"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-3 0h6"/>',
  pen: '<path d="m4 20 4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16zm10-13 3 3"/>',
  play: '<path d="m9 6 10 6-10 6z"/>',
  spark:
    '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/>',
  volume: '<path d="M4 10v4h4l5 4V6l-5 4zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
};

function icon(name, className = '') {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character],
  );
}

const skillIcons = {
  Vocabulary: 'spark',
  Reading: 'book',
  Listening: 'head',
  Speaking: 'mic',
  Writing: 'pen',
};

function activities() {
  return course.units.flatMap((unit) => [...unit.lessons, unit.exam]);
}

function totals(items, completed) {
  return items.reduce(
    (result, activity) => {
      const progress = activityProgress(activity, completed);
      return { done: result.done + progress.done, total: result.total + progress.total };
    },
    { done: 0, total: 0 },
  );
}

function percent({ done, total }) {
  return total ? Math.round((done / total) * 100) : 0;
}

function progressBar(progress, extraClass = '') {
  return `<div class="progress-track ${extraClass}" role="progressbar" aria-label="Exercise progress" aria-valuenow="${progress.done}" aria-valuemin="0" aria-valuemax="${progress.total}"><span style="width: ${percent(progress)}%"></span></div>`;
}

function shell(content, completed, warning) {
  const progress = totals(activities(), completed);
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1']
    .map((level) => {
      const available = courses.find(
        (item) => item.language === course.language && item.cefrLevel === level,
      );
      if (level === course.cefrLevel) {
        return `<div class="side-level active-level"><span>${level}</span><small>${escapeHtml(course.levelName)}</small><span class="level-marker"></span></div>`;
      }
      return available
        ? `<button class="side-level side-level-button" type="button" data-select-course="${escapeHtml(available.id)}"><span>${level}</span><small>${escapeHtml(available.levelName)}</small></button>`
        : `<div class="side-level muted"><span>${level}</span><small>Coming later</small></div>`;
    })
    .join('');
  return `
    <aside class="sidebar">
      <a class="brand" href="#/languages" aria-label="Lugha home"><span class="brand-mark">l<span>.</span></span><span>lugha<span class="brand-period">.</span></span></a>
      <div class="sidebar-section">
        <p class="side-label">YOUR LEARNING SPACE</p>
        <a class="side-link active" href="#/">${icon('book')} <span>My course</span> ${icon('chevron', 'side-chevron')}</a>
      </div>
      <div class="sidebar-section side-levels">
        <p class="side-label">YOUR LANGUAGE</p>
        <div class="language-switch"><span class="language-avatar">${escapeHtml(course.language[0])}</span><span><strong>${escapeHtml(course.language)}</strong><small>${escapeHtml(course.localName)} · ${escapeHtml(course.level)}</small></span><span class="language-dot"></span></div>
        <div class="side-level-label">COURSE LEVELS</div>
        ${levels}
      </div>
      <div class="sidebar-footer">
        <div class="sidebar-progress-top"><span>Your progress</span><strong data-course-percent>${percent(progress)}%</strong></div>
        <div data-course-bar>${progressBar(progress)}</div>
        <p>Progress is saved on this device.</p>
      </div>
    </aside>
    <main class="main">
      <div class="topbar"><a class="all-languages-link" href="#/languages">← All languages</a>${courses.length > 1 ? `<label class="course-picker">COURSE <select data-course-select aria-label="Choose a language and course">${courses.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === course.id ? 'selected' : ''}>${escapeHtml(item.language)} · ${escapeHtml(item.level)}</option>`).join('')}</select></label>` : `<span class="topbar-right">${escapeHtml(course.language.toUpperCase())} · ${escapeHtml(course.level)}</span>`}</div>
      <div class="main-inner">
        <div class="storage-warning" id="storage-warning" role="status" ${warning ? '' : 'hidden'}>${escapeHtml(warning)}</div>
        ${content}
        <footer class="footer"><span>Lugha language courses</span><span>Progress is saved on this device.</span></footer>
      </div>
    </main>`;
}

function languagesPage() {
  const cards = courses
    .map((item) => {
      const lessonCount = item.units.reduce((count, unit) => count + unit.lessons.length, 0);
      return `<a class="language-card" href="?course=${encodeURIComponent(item.id)}#/" data-select-course="${escapeHtml(item.id)}">
        <span class="language-card-icon" aria-hidden="true">${escapeHtml(item.language[0])}</span>
        <span class="language-card-copy"><span class="eyebrow">${escapeHtml(item.localName)} · ${escapeHtml(item.level)}</span><strong>${escapeHtml(item.language)}</strong><span>${lessonCount} lessons · ${escapeHtml(item.levelName)}</span></span>
        ${icon('arrow')}
      </a>`;
    })
    .join('');
  return `<div class="languages-page">
    <header class="languages-header"><a class="brand" href="#/languages" aria-label="Lugha home"><span class="brand-mark">l<span>.</span></span><span>lugha<span class="brand-period">.</span></span></a><span>LANGUAGE COURSES</span></header>
    <main class="languages-main">
      <section class="languages-intro"><p class="eyebrow">YOUR LEARNING SPACE</p><h1>Choose your language<span>.</span></h1><p>Build your skills with practical lessons, listening, and exercises at your own pace.</p></section>
      <section class="languages-section"><div class="section-heading"><div><p class="eyebrow">AVAILABLE COURSES</p><h2>Start your journey<span>.</span></h2><p>Select a course to see its learning path.</p></div></div><div class="languages-grid">${cards}</div></section>
      <footer class="footer"><span>Lugha language courses</span><span>Progress is saved on this device.</span></footer>
    </main>
  </div>`;
}

function firstIncomplete(completed) {
  return course.units
    .flatMap((unit) => unit.lessons)
    .find((lesson) => activityProgress(lesson, completed).done < lesson.exercises.length);
}

function lessonLink(lesson, completed, index) {
  const progress = activityProgress(lesson, completed);
  const done = progress.done === progress.total;
  return `<a class="lesson-row" href="#/lesson/${escapeHtml(lesson.id)}">
    <span class="lesson-icon ${done ? 'is-done' : ''}">${icon(done ? 'check' : skillIcons[lesson.skill])}</span>
    <span class="lesson-copy"><span class="lesson-kicker">LESSON ${String(index + 1).padStart(2, '0')} <span>·</span> ${escapeHtml(lesson.skill.toUpperCase())}</span><strong>${escapeHtml(lesson.title)}</strong></span>
    <span class="lesson-meta">${done ? 'Completed' : `${lesson.duration} min`}</span>
    ${icon('chevron', 'row-chevron')}
  </a>`;
}

function unitCard(unit, unitIndex, completed, lessonOffset) {
  const progress = totals([...unit.lessons, unit.exam], completed);
  const examProgress = activityProgress(unit.exam, completed);
  return `<article class="unit-card">
    <div class="unit-heading">
      <div class="unit-number">${String(unitIndex + 1).padStart(2, '0')}</div>
      <div class="unit-heading-copy"><p class="eyebrow">UNIT ${String(unitIndex + 1).padStart(2, '0')} <span class="eyebrow-line"></span> ${escapeHtml(unit.subtitle.toUpperCase())}</p><h3>${escapeHtml(unit.title)}</h3><p>${escapeHtml(unit.overview)}</p></div>
      <span class="unit-progress">${progress.done}/${progress.total} exercises</span>
    </div>
    <div class="lesson-list">${unit.lessons.map((lesson, index) => lessonLink(lesson, completed, lessonOffset + index)).join('')}</div>
    <div class="review-links">
      <a class="review-card" href="#/summary/${escapeHtml(unit.id)}"><span class="review-icon summary-icon">${icon('book')}</span><span><small>REVIEW</small><strong>Unit summary</strong><em>Review key points</em></span>${icon('arrow', 'review-arrow')}</a>
      <a class="review-card" href="#/exam/${escapeHtml(unit.id)}"><span class="review-icon exam-icon">${icon('spark')}</span><span><small>ASSESSMENT</small><strong>Unit check-in</strong><em>${examProgress.done}/${examProgress.total} questions complete</em></span>${icon('arrow', 'review-arrow')}</a>
    </div>
  </article>`;
}

function overview(completed) {
  const first = firstIncomplete(completed);
  const progress = totals(activities(), completed);
  const lessonCount = course.units.reduce((count, unit) => count + unit.lessons.length, 0);
  const lastUnit = course.units.at(-1);
  let offset = 0;
  const units = course.units
    .map((unit, index) => {
      const markup = unitCard(unit, index, completed, offset);
      offset += unit.lessons.length;
      return markup;
    })
    .join('');
  return `
    <div class="page-intro"><div><p class="eyebrow">COURSE OVERVIEW</p><p class="greeting">${escapeHtml(course.language)} <span>${escapeHtml(course.level)} · ${escapeHtml(course.levelName)}</span></p></div></div>
    <section class="hero">
      <div class="hero-copy"><div class="hero-label"><span></span> ${escapeHtml(course.level)} · ${escapeHtml(course.levelName.toUpperCase())}</div><h1>Learn ${escapeHtml(course.language)}<span>.</span></h1><p>Study vocabulary and practice reading, listening, speaking, and writing through lessons and exercises.</p><div class="hero-actions"><a class="button button-dark" href="${first ? `#/lesson/${escapeHtml(first.id)}` : `#/summary/${escapeHtml(lastUnit.id)}`}">${first ? (progress.done ? 'Continue learning' : 'Start learning') : 'Review course'} ${icon('arrow')}</a></div></div>
      <div class="hero-art" aria-hidden="true"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-sun">✳</div><div class="art-dots">✦ &nbsp; ✦ &nbsp; ✦</div></div>
    </section>
    <div class="journey-stats"><div><span class="stat-icon">${icon('book')}</span><p><strong>${lessonCount} lessons</strong><small>Across ${course.units.length} units</small></p></div><div><span class="stat-icon">${icon('spark')}</span><p><strong>${course.units.length} unit check-ins</strong><small>Review each unit</small></p></div><div><span class="stat-icon">${icon('check')}</span><p><strong>${progress.done} of ${progress.total} exercises</strong><small>Completed</small></p></div></div>
    <section class="path-section">
      <div class="section-heading"><div><p class="eyebrow">COURSE CONTENT</p><h2>Your learning path<span>.</span></h2><p>Choose a lesson, review a unit summary, or complete a check-in.</p></div><span class="section-count">${escapeHtml(course.language.toUpperCase())} &nbsp; / &nbsp; ${escapeHtml(course.level)}</span></div>
      <div class="level-panel"><div><span class="level-pill">${escapeHtml(course.cefrLevel)}</span><div><strong>${escapeHtml(course.levelName)} <span>·</span> ${escapeHtml(course.level)}</strong><p>${escapeHtml(course.levelOverview)}</p></div></div><details><summary>What does ${escapeHtml(course.cefrLevel)} mean? <span>+</span></summary><p>${escapeHtml(course.levelDescription)} <a href="https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale/" target="_blank" rel="noopener noreferrer">About CEFR levels ↗</a></p></details></div>
      <div class="unit-stack">${units}</div>
      <div class="coming-soon"><div><span class="coming-icon">✳</span><div><strong>Additional levels</strong><p>${escapeHtml(course.futureNote)}</p></div></div></div>
    </section>`;
}

function exerciseMarkup(exercise, index, activityId, completed) {
  const done = completed.has(exerciseKey(activityId, exercise.id));
  const prompt = escapeHtml(exercise.prompt);
  if (exercise.type === 'continue') {
    return `<article class="exercise-card offline-card" data-exercise="${escapeHtml(exercise.id)}"><div class="exercise-top"><span class="question-number">PRACTICE ${String(index + 1).padStart(2, '0')}</span><span class="exercise-status">${done ? 'Completed ✓' : 'OFFLINE PRACTICE'}</span></div><h3>${prompt}</h3><p>Try this away from the screen. There is no automatic marking for this activity.</p><button class="button button-dark continue-button" type="button" data-continue="${escapeHtml(exercise.id)}" ${done ? 'disabled' : ''}>${done ? 'Completed' : 'Continue'} ${icon('arrow')}</button></article>`;
  }
  const choices = exercise.type === 'choice' ? exercise.options : ['True', 'False'];
  const fields =
    exercise.type === 'text'
      ? `<label class="input-label" for="answer-${escapeHtml(exercise.id)}">Your answer</label><input id="answer-${escapeHtml(exercise.id)}" name="response" type="text" autocomplete="off" placeholder="Type your answer here" />`
      : `<fieldset><legend class="sr-only">${prompt}</legend><div class="options">${choices.map((option) => `<label class="option"><input type="radio" name="response" value="${escapeHtml(exercise.type === 'boolean' ? option.toLowerCase() : option)}" /><span>${escapeHtml(option)}</span></label>`).join('')}</div></fieldset>`;
  return `<form class="exercise-card" data-exercise="${escapeHtml(exercise.id)}" novalidate><div class="exercise-top"><span class="question-number">QUESTION ${String(index + 1).padStart(2, '0')}</span><span class="exercise-status">${done ? 'Completed ✓' : exercise.type === 'text' ? 'WRITE YOUR ANSWER' : exercise.type === 'boolean' ? 'TRUE OR FALSE' : 'MULTIPLE CHOICE'}</span></div><h3>${prompt}</h3>${fields}<button class="button button-outline" type="submit">Check answer ${icon('arrow')}</button><div class="feedback" aria-live="polite"></div></form>`;
}

function audioMarkup(lesson) {
  const audioId = `${course.id}--${lesson.id}`;
  const recording = audioManifest[audioId];
  const generated =
    typeof recording === 'string'
      ? recording === lesson.audio.text
      : recording?.text === lesson.audio.text &&
        JSON.stringify(recording.segments) === JSON.stringify(listeningAudio[audioId]);
  const player = generated
    ? `<audio controls preload="none" src="${import.meta.env.BASE_URL}audio/${escapeHtml(audioId)}.mp3">Your browser does not support audio playback.</audio><p class="audio-help">Audio generated with AI.</p>`
    : `<button class="button button-dark speech-button" type="button" data-speech>${icon('play')} Play listening audio</button><p class="audio-help" data-speech-status>Checking for a ${escapeHtml(course.language)} voice on your device…</p>`;
  return `<section class="audio-card"><div class="audio-title"><span class="audio-icon">${icon('head')}</span><div><p class="eyebrow">LISTENING</p><h2>Listen and practice</h2></div></div><p>Play the audio or open the transcript and translation below.</p>${player}<details class="transcript"><summary>Read the transcript <span>+</span></summary><p lang="${escapeHtml(course.audioLocale)}">${escapeHtml(lesson.audio.text)}</p><p class="translation">${escapeHtml(lesson.audio.translation)}</p></details></section>`;
}

function detailHeader(kicker, title, intro) {
  return `<a class="back-link" href="#/">${icon('back')} Back to your learning path</a><div class="detail-heading"><p class="eyebrow">${kicker}</p><h1>${escapeHtml(title)}<span>.</span></h1><p>${escapeHtml(intro)}</p></div>`;
}

function exampleMarkup(example) {
  const text = vocabularyAudioText(example);
  const id = vocabularyAudioId(course.id, text);
  return `<div class="example"><div class="example-copy"><strong lang="${escapeHtml(course.audioLocale)}">${escapeHtml(example.text)}</strong><span>${escapeHtml(example.en)}</span></div><button class="example-audio" type="button" data-vocabulary-audio="${escapeHtml(id)}" data-vocabulary-text="${escapeHtml(text)}" aria-label="Listen to ${escapeHtml(example.text)}" title="Listen" disabled>${icon('volume')}</button></div>`;
}

function lessonPage(lesson, unit, completed) {
  const progress = activityProgress(lesson, completed);
  return `${detailHeader(`${escapeHtml(unit.title.toUpperCase())} <span class="eyebrow-line"></span> ${escapeHtml(lesson.skill.toUpperCase())}`, lesson.title, lesson.intro)}
    <div class="lesson-layout"><div class="lesson-main">
      <div class="lesson-info"><span>${icon(skillIcons[lesson.skill])} ${escapeHtml(lesson.skill)}</span><span>${icon('clock')} ${lesson.duration} min</span><span>${icon('spark')} ${escapeHtml(course.level)} beginner</span></div>
      <section class="learn-section"><div class="content-heading"><span class="section-index">01</span><div><p class="eyebrow">LESSON CONTENT</p><h2>Key concepts<span>.</span></h2></div></div><p class="vocabulary-audio-status" data-vocabulary-status role="status">Use the sound buttons to listen to examples.</p>${lesson.explanation.map((block) => `<article class="explanation"><h3>${escapeHtml(block.heading)}</h3><p>${escapeHtml(block.body)}</p>${block.examples?.length ? `<div class="examples">${block.examples.map(exampleMarkup).join('')}</div>` : ''}</article>`).join('')}</section>
      ${lesson.audio ? audioMarkup(lesson) : ''}
      ${exerciseSection(lesson, completed)}
      ${nextLink('lesson', lesson.id)}
    </div><aside class="lesson-aside"><div class="aside-card"><p class="eyebrow">LESSON PROGRESS</p><h3>Exercises<span>.</span></h3><p>Progress is saved on this device.</p><div class="aside-progress"><span>Completed</span><strong data-activity-count>${progress.done} / ${progress.total}</strong></div><div data-activity-bar>${progressBar(progress)}</div></div></aside></div>`;
}

function exerciseSection(activity, completed) {
  return `<section class="practice-section"><div class="content-heading"><span class="section-index">02</span><div><p class="eyebrow">PRACTICE</p><h2>Exercises<span>.</span></h2></div></div><p class="practice-intro">Progress is saved on this device when you check an answer or complete a practice, even if an answer is incorrect.</p><div class="exercise-list">${activity.exercises.map((exercise, index) => exerciseMarkup(exercise, index, activity.id, completed)).join('')}</div></section>`;
}

function summaryPage(unit) {
  return `${detailHeader('UNIT SUMMARY', unit.summary.title, 'Review the key points from this unit.')}<div class="summary-page"><div class="summary-lead"><span>✳</span><div><p class="eyebrow">REVIEW</p><h2>Key points</h2><p>Use this summary as a reference before the unit check-in.</p></div></div><ol class="summary-list">${unit.summary.points.map((point, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${escapeHtml(point)}</p></li>`).join('')}</ol>${nextLink('summary', unit.id)}</div>`;
}

function examPage(unit, completed) {
  return `${detailHeader('UNIT CHECK-IN', unit.exam.title, `Review what you learned in ${unit.title}. You can retry each question.`)}<div class="exam-page"><div class="exam-note">${icon('spark')} <span>Answers are checked individually; there is no overall grade.</span></div>${exerciseSection(unit.exam, completed)}${nextLink('exam', unit.id)}</div>`;
}

function nextLink(kind, id) {
  const sequence = course.units.flatMap((unit) => [
    ...unit.lessons.map((lesson) => ({ kind: 'lesson', id: lesson.id, title: lesson.title })),
    { kind: 'summary', id: unit.id, title: 'Unit summary' },
    { kind: 'exam', id: unit.id, title: 'Unit check-in' },
  ]);
  const index = sequence.findIndex((entry) => entry.kind === kind && entry.id === id);
  const next = sequence[index + 1];
  return `<div class="next-step"><span>NEXT ACTIVITY</span><a class="button button-dark" href="${next ? `#/${next.kind}/${escapeHtml(next.id)}` : '#/'}">${next ? `Next: ${escapeHtml(next.title)}` : 'Back to your course'} ${icon('arrow')}</a></div>`;
}

function findRoute() {
  const [kind, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (
    kind === 'languages' ||
    (!location.hash && !new URLSearchParams(location.search).has('course'))
  )
    return { kind: 'languages' };
  if (!kind) return { kind: 'overview' };
  const unit = course.units.find(
    (item) => item.id === id || item.lessons.some((lesson) => lesson.id === id),
  );
  if (kind === 'lesson' && unit) {
    const lesson = unit.lessons.find((item) => item.id === id);
    if (lesson) return { kind, unit, activity: lesson };
  }
  if ((kind === 'summary' || kind === 'exam') && unit?.id === id) {
    return { kind, unit, activity: kind === 'exam' ? unit.exam : null };
  }
  return { kind: 'not-found' };
}

export function initApp(root, getStorage = () => localStorage) {
  course =
    courses.find((item) => item.id === new URLSearchParams(location.search).get('course')) ??
    courses[0];
  let state = loadProgress(getStorage, course.id);
  let route;
  let vocabularyAudio;

  function render() {
    if (globalThis.speechSynthesis) globalThis.speechSynthesis.cancel();
    if (vocabularyAudio) vocabularyAudio.pause();
    vocabularyAudio = null;
    route = findRoute();
    if (route.kind === 'languages') {
      root.innerHTML = languagesPage();
      return;
    }
    let content;
    if (route.kind === 'overview') content = overview(state.completed);
    else if (route.kind === 'lesson')
      content = lessonPage(route.activity, route.unit, state.completed);
    else if (route.kind === 'summary') content = summaryPage(route.unit);
    else if (route.kind === 'exam') content = examPage(route.unit, state.completed);
    else
      content = `${detailHeader('PAGE NOT FOUND', 'Page not found', 'This page is not available.')}<a class="button button-dark" href="#/">Back to your course ${icon('arrow')}</a>`;
    root.innerHTML = shell(content, state.completed, state.warning);
    updateSpeechStatus();
  }

  function updateProgress() {
    state.warning = saveProgress(getStorage, state.completed, course.id);
    const warning = root.querySelector('#storage-warning');
    warning.textContent = state.warning;
    warning.hidden = !state.warning;
    const progress = totals(activities(), state.completed);
    root.querySelector('[data-course-percent]').textContent = `${percent(progress)}%`;
    root.querySelector('[data-course-bar]').innerHTML = progressBar(progress);
    if (route.activity) {
      const activityCount = root.querySelector('[data-activity-count]');
      if (activityCount) {
        const activity = activityProgress(route.activity, state.completed);
        activityCount.textContent = `${activity.done} / ${activity.total}`;
        root.querySelector('[data-activity-bar]').innerHTML = progressBar(activity);
      }
    }
  }

  function courseVoice() {
    return globalThis.speechSynthesis
      ?.getVoices()
      .find(
        (voice) => voice.lang.toLowerCase().split(/[-_]/)[0] === course.audioLocale.toLowerCase(),
      );
  }

  function updateSpeechStatus() {
    const button = root.querySelector('[data-speech]');
    const voice = courseVoice();
    if (button) {
      const status = root.querySelector('[data-speech-status]');
      button.disabled = !voice;
      status.textContent = voice
        ? `Played using a ${course.language} voice on your device. Voice quality may vary.`
        : `No ${course.language} voice is available on this device, and a recording has not been added yet. Please read the transcript.`;
    }
    const examples = [...root.querySelectorAll('[data-vocabulary-audio]')];
    let missing = false;
    for (const example of examples) {
      const recorded =
        audioManifest[example.dataset.vocabularyAudio] === example.dataset.vocabularyText;
      example.disabled = !recorded && !voice;
      if (!recorded) missing = true;
    }
    const vocabularyStatus = root.querySelector('[data-vocabulary-status]');
    if (vocabularyStatus) {
      vocabularyStatus.textContent = missing
        ? voice
          ? 'Use the sound buttons to listen. Missing recordings use a voice on your device.'
          : `Some examples have no recording and no ${course.language} voice is available on this device.`
        : 'Use the sound buttons to listen to AI-generated recordings.';
    }
  }

  root.addEventListener('submit', (event) => {
    const form = event.target.closest('form[data-exercise]');
    if (!form || !route.activity) return;
    event.preventDefault();
    const exercise = route.activity.exercises.find((item) => item.id === form.dataset.exercise);
    const response = new FormData(form).get('response');
    const feedback = form.querySelector('.feedback');
    if (typeof response !== 'string' || !response.trim()) {
      feedback.className = 'feedback feedback-error';
      feedback.textContent = 'Choose or enter an answer first.';
      return;
    }
    const correct = isCorrect(exercise, response);
    const answer = Array.isArray(exercise.answer) ? exercise.answer[0] : String(exercise.answer);
    const displayedAnswer = /[.!?…]$/u.test(answer) ? answer : `${answer}.`;
    feedback.className = `feedback ${correct ? 'feedback-correct' : 'feedback-error'}`;
    feedback.innerHTML = `<strong>${correct ? 'Nicely done!' : `Not quite. The answer is ${escapeHtml(displayedAnswer)}`}</strong><span>${escapeHtml(exercise.explanation)}</span>`;
    state.completed.add(exerciseKey(route.activity.id, exercise.id));
    form.querySelector('.exercise-status').textContent = 'Completed ✓';
    updateProgress();
  });

  root.addEventListener('click', (event) => {
    const continueButton = event.target.closest('[data-continue]');
    if (continueButton && route.activity) {
      state.completed.add(exerciseKey(route.activity.id, continueButton.dataset.continue));
      continueButton.disabled = true;
      continueButton.innerHTML = `Completed ${icon('check')}`;
      continueButton.closest('[data-exercise]').querySelector('.exercise-status').textContent =
        'Completed ✓';
      updateProgress();
    }
    if (event.target.closest('[data-speech]') && route.activity?.audio) {
      if (vocabularyAudio) vocabularyAudio.pause();
      const voice = courseVoice();
      if (!voice) {
        updateSpeechStatus();
        return;
      }
      const utterance = new SpeechSynthesisUtterance(route.activity.audio.text);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 0.88;
      const status = root.querySelector('[data-speech-status]');
      utterance.onerror = () => {
        status.textContent = 'Audio could not be played. Please try again or read the transcript.';
      };
      globalThis.speechSynthesis.cancel();
      globalThis.speechSynthesis.speak(utterance);
    }
    const example = event.target.closest('[data-vocabulary-audio]');
    if (example && !example.disabled) {
      const status = root.querySelector('[data-vocabulary-status]');
      if (vocabularyAudio) vocabularyAudio.pause();
      globalThis.speechSynthesis?.cancel();
      for (const player of root.querySelectorAll('audio')) {
        if (!player.paused) player.pause();
      }
      if (audioManifest[example.dataset.vocabularyAudio] === example.dataset.vocabularyText) {
        vocabularyAudio = new Audio(
          `${import.meta.env.BASE_URL}audio/${example.dataset.vocabularyAudio}.mp3`,
        );
        vocabularyAudio.onerror = () => {
          status.textContent = 'The recording could not be played. Please try again.';
        };
        vocabularyAudio.play().catch(() => {
          status.textContent = 'The recording could not be played. Please try again.';
        });
      } else {
        const voice = courseVoice();
        if (!voice) {
          updateSpeechStatus();
          return;
        }
        const utterance = new SpeechSynthesisUtterance(example.dataset.vocabularyText);
        utterance.voice = voice;
        utterance.lang = voice.lang;
        utterance.rate = 0.88;
        utterance.onerror = () => {
          status.textContent = 'Audio could not be played. Please try again.';
        };
        globalThis.speechSynthesis.speak(utterance);
      }
    }
  });

  root.addEventListener(
    'play',
    (event) => {
      if (event.target.matches('audio')) {
        if (vocabularyAudio) vocabularyAudio.pause();
        globalThis.speechSynthesis?.cancel();
      }
    },
    true,
  );

  function selectCourse(id) {
    const selected = courses.find((item) => item.id === id);
    if (!selected || (selected.id === course.id && route.kind !== 'languages')) return;
    const url = new URL(location.href);
    url.searchParams.set('course', selected.id);
    url.hash = '#/';
    history.pushState(null, '', url);
    course = selected;
    state = loadProgress(getStorage, course.id);
    render();
    globalThis.scrollTo(0, 0);
  }

  root.addEventListener('change', (event) => {
    if (event.target.matches('[data-course-select]')) selectCourse(event.target.value);
  });

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-select-course]');
    if (
      !button ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (button.tagName === 'A') event.preventDefault();
    selectCourse(button.dataset.selectCourse);
  });

  globalThis.addEventListener('popstate', () => {
    course =
      courses.find((item) => item.id === new URLSearchParams(location.search).get('course')) ??
      courses[0];
    state = loadProgress(getStorage, course.id);
    render();
  });

  globalThis.addEventListener('hashchange', () => {
    render();
    globalThis.scrollTo(0, 0);
  });
  globalThis.speechSynthesis?.addEventListener('voiceschanged', updateSpeechStatus);
  render();
}
