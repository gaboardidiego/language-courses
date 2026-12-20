import { unit0 } from './unit-0.js';
import { unit1 } from './unit-1.js';
import { unit2 } from './unit-2.js';
import { unit3 } from './unit-3.js';
import { unit4 } from './unit-4.js';
import { unit5 } from './unit-5.js';

export const course = {
  id: 'swahili-a1-1',
  language: 'Swahili',
  localName: 'Kiswahili',
  level: 'A1.1',
  cefrLevel: 'A1',
  levelName: 'Beginner',
  levelOverview: 'First words, familiar faces, everyday moments.',
  levelDescription:
    'A1 learners use familiar everyday expressions, introduce themselves and take part in simple conversations when the other person speaks slowly and helps. A1.1 is our first part of A1, not a separate official CEFR level.',
  futureNote:
    'A1.2 and levels A2–C1 are not available yet. For now, enjoy getting started with A1.1.',
  audioLocale: 'sw',
  greeting: 'Karibu!',
  greetingMeaning: 'Welcome in.',
  featuredWord: 'Habari!',
  featuredPronunciation: 'huh-bah-ree',
  featuredTranslation: 'Hello, how are you?',
  units: [unit0, unit1, unit2, unit3, unit4, unit5],
};

export const courses = [course];
