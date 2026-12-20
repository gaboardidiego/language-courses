import { unit0 } from './unit-0.js';
import { unit1 } from './unit-1.js';
import { unit2 } from './unit-2.js';
import { unit3 } from './unit-3.js';
import { unit4 } from './unit-4.js';
import { unit5 } from './unit-5.js';
import { unit6 } from './unit-6.js';
import { unit7 } from './unit-7.js';
import { italianUnit0 } from './italian/unit-0.js';
import { italianUnit1 } from './italian/unit-1.js';
import { italianUnit2 } from './italian/unit-2.js';
import { italianUnit3 } from './italian/unit-3.js';
import { italianUnit4 } from './italian/unit-4.js';
import { italianUnit5 } from './italian/unit-5.js';
import { italianUnit6 } from './italian/unit-6.js';

export const course = {
  id: 'swahili-a1-1',
  language: 'Swahili',
  localName: 'Kiswahili',
  level: 'A1.1',
  cefrLevel: 'A1',
  levelName: 'Beginner',
  levelOverview: 'Learn basic vocabulary and practice everyday communication.',
  levelDescription:
    'A1 learners use familiar everyday expressions, introduce themselves and take part in simple conversations when the other person speaks slowly and helps. A1.1 is our first part of A1, not a separate official CEFR level.',
  futureNote: 'A1.2 and levels A2–C1 are not available yet.',
  audioLocale: 'sw',
  units: [unit0, unit1, unit2, unit3, unit4, unit5, unit6, unit7],
};

export const italianCourse = {
  id: 'italian-a1-1',
  language: 'Italian',
  localName: 'Italiano',
  level: 'A1.1',
  cefrLevel: 'A1',
  levelName: 'Beginner',
  levelOverview: 'Learn the foundations of Italian for everyday situations.',
  levelDescription:
    'A1 learners use familiar everyday expressions, introduce themselves and take part in simple conversations when the other person speaks slowly and helps. A1.1 is our first part of A1, not a separate official CEFR level.',
  futureNote: 'A1.2 and levels A2–C1 are not available yet.',
  audioLocale: 'it',
  units: [
    italianUnit0,
    italianUnit1,
    italianUnit2,
    italianUnit3,
    italianUnit4,
    italianUnit5,
    italianUnit6,
  ],
};

export const courses = [course, italianCourse];
