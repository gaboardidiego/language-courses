# Lugha

A static, mobile-friendly language-learning site with Swahili and Italian A1.1 courses. Both
include vocabulary, reading, listening, offline speaking and writing practice, unit summaries and
check-ins. A1.1 is the first part of each course's A1, not a separate official CEFR level; the
rest of A1 and A2–C1 are not yet available.

The course introduces pronunciation, greetings, personal information, family, food, routines,
dates, directions, shopping, numbers and whole-hour times. It also introduces present-tense
statements and negatives for people, and phrases for asking someone to repeat slowly. These
topics are a practical first-stage syllabus, not a guarantee of complete A1 proficiency.
Italian introduces sounds and spelling, introductions, people and family, articles and agreement,
everyday routines, food, directions, dates, and making plans. It also introduces common
present-tense verbs, simple negatives and requests. Independent conversation, further grammar
and broader vocabulary need continued study and practice in both languages.

## Run and check locally

Use Node.js 22.13 or later (or Node.js 24+):

```sh
npm ci
npm run dev
```

Open the address printed by Vite and choose a language from the home page. Use “All languages”
to return to the course selector. Before pushing, run:

```sh
npm run format:check
npm run lint
npm test
npm run build
```

The site saves completed exercises in browser local storage. Progress is specific to the browser
and device, is not synchronized, and is lost if that site's browser data is cleared. Checking an
answer counts as completed even if it is incorrect; you can always retry. Speaking and writing
activities are self-reported using Continue.
The site warns if it cannot read or save progress.

## Listening and vocabulary audio

Each listening lesson includes a transcript and translation. If generated recordings have not been
added, the site uses an installed voice in the course language when one is available. Lesson
examples also have sound buttons for words and phrases, using generated recordings or an
installed voice. Voice availability and quality depend on the device; when neither a recording
nor a suitable voice is available, the button is disabled.

To generate MP3 recordings with the OpenAI API, use an account with API access and sufficient
credits. Generation requires an internet connection and sends the listening transcripts and
lesson examples to OpenAI; it may incur charges for each request. Dialogues use a separate
request per turn, so regenerating them makes multiple requests. The audio is AI-generated.
Install `ffmpeg` with the `libmp3lame` encoder to combine dialogue turns into one MP3.
The first vocabulary generation currently makes hundreds of requests. Generated
files can be played without an API connection. To use the key stored in the Linux secret service,
run:

```sh
OPENAI_API_KEY="$(secret-tool lookup service ddai account openai)" npm run audio:generate
```

Alternatively set `OPENAI_API_KEY` securely in the environment. Never commit the key. Generated
files go into `public/audio/`; commit them **and** `src/audio-manifest.json`, then push to rebuild
the site. Identical examples are recorded once per course and reused throughout that course. To
update the audio later, run the same command: existing recordings with unchanged text are skipped.
Changed or missing recordings are generated; `-- --force` regenerates all recordings and incurs
additional charges. Use `npm run audio:generate -- --listening-only` to generate listening
recordings without generating vocabulary; add `--force` to regenerate every listening recording.
For listening, changes to the voice or turns also trigger regeneration. If the text or the
generated recording's voice configuration changes, the old recording is not used until it is
regenerated.

Listening input is defined in `src/listening-audio.json`, keyed by course and lesson ID. Each
ordered turn specifies its OpenAI `voice` and spoken `text`; include `speaker` for labels present
in the transcript. Speaker labels are displayed in the transcript but are not spoken. Use the
same voice for each appearance of a speaker and different voices for different speakers.
Unlabelled dialogues can also be split into turns with different voices. The turns, including
any speaker labels, must reconstruct the lesson transcript. The output remains one MP3 per
lesson, and `src/audio-manifest.json` records its transcript and voice configuration.

The generator saves each turn before updating the recording and manifest, and resumes saved
turns after an interruption. Only one generator can run at a time. If it reports a leftover
lock, first make sure no generator is running, then remove the empty `.audio-generation.lock`
directory and rerun. If it reports an unfinished request without saved audio, the request may
already have been charged and cannot be recovered automatically. Check OpenAI usage and decide
whether to retry before removing `.audio-generation.pending.json`; the next run will restart that
recording, including any previously saved turns, and may charge again. Keep the ignored
`.audio-generation.*` files until recovery is complete, and do not run generators in separate
copies of the repository at the same time.

## GitHub Pages

The included Actions workflow checks formatting, lint, tests and the build for pull requests and
pushes to `main`. Successful pushes to `main` upload and deploy the built site with GitHub Pages.
The build uses relative asset paths and hash-based navigation, so it works under a repository
subpath.

In the repository's **Settings → Pages**, choose **GitHub Actions** as the build source. Enable
Actions if needed. GitHub Pages for a private repository requires an eligible GitHub plan; if
Pages settings are unavailable, upgrade the plan or change visibility only if appropriate. After
Pages is enabled, push the project to `main` or run the workflow manually on `main`. The Pages
URL appears in Settings and the deployment job. No access token is needed in the workflow.

## Adding course content

Content lives in `src/content/`. Add a language or level as a separate entry in the `courses`
registry in the course index; the course selector appears when multiple courses are available,
and their progress is stored separately. Each course contains units, and each unit has lessons, a
summary and an exam. Lessons have a stable ID, skill, explanation blocks and exercises; listening
lessons also include a transcript and English translation. Examples use `text` for the target
language and `en` for the English translation. Include introduced words and phrases as examples
so learners can listen to them. Exercises use `choice`,
`boolean`, `text` or `continue`. Graded questions include an answer and an individual explanation;
`continue` is for self-reported offline practice. Keep IDs stable to preserve saved progress and
add focused tests when changing the content model.

The A1 learning goal is based on the
[Council of Europe CEFR global scale](https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale/).
The choice of beginner topics was also informed by the
[University of Queensland Swahili Level 1 course outline](https://iml.uq.edu.au/files/47013/Swahili%20Level%201%20-%20Web%20Content%20current%202026.pdf).
Italian topics were informed by the
[Free University of Bozen-Bolzano Italian A1.1 syllabus](https://guide.unibz.it/assets/languages/language-courses/syllabi-single-modules/Syllabi-Italiano/Syllabus_Italiano_A1.1.pdf).
