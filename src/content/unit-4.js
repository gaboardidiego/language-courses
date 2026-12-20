export const unit4 = {
  id: 'unit-4',
  title: 'Days and daily routines',
  subtitle: 'Talk about your week and make a simple schedule',
  overview:
    'Learn the days and months, simple dates, parts of the day, and everyday activities. Read and listen to simple schedules, then write about your own routine.',
  lessons: [
    {
      id: 'unit-4-vocabulary-days-and-routines',
      title: 'Days, times of day, and activities',
      skill: 'Vocabulary',
      duration: 20,
      intro:
        'Learn the words for a week and a few useful activities. We will describe a schedule without using clock times.',
      explanation: [
        {
          heading: 'Days of the week',
          body: 'These are the seven days, listed here from Monday to Sunday. In the traditional Swahili week, Saturday is the first day.',
          examples: [
            { text: 'Jumatatu', en: 'Monday' },
            { text: 'Jumanne', en: 'Tuesday' },
            { text: 'Jumatano', en: 'Wednesday' },
            { text: 'Alhamisi', en: 'Thursday' },
            { text: 'Ijumaa', en: 'Friday' },
            { text: 'Jumamosi', en: 'Saturday' },
            { text: 'Jumapili', en: 'Sunday' },
          ],
        },
        {
          heading: 'Yesterday, today, tomorrow',
          body: 'Leo means today, kesho means tomorrow, and jana means yesterday. Leo ni says what day it is; jana ilikuwa says what day it was.',
          examples: [
            { text: 'Jana ilikuwa Jumapili.', en: 'Yesterday was Sunday.' },
            { text: 'Leo ni Jumatatu.', en: 'Today is Monday.' },
            { text: 'Kesho ni Jumanne.', en: 'Tomorrow is Tuesday.' },
          ],
        },
        {
          heading: 'Parts of the day',
          body: 'Mchana can mean daytime or afternoon. These words describe broad parts of the day, not precise clock times.',
          examples: [
            { text: 'asubuhi', en: 'morning / in the morning' },
            { text: 'mchana', en: 'daytime / in the afternoon' },
            { text: 'jioni', en: 'evening / in the evening' },
            { text: 'usiku', en: 'night / at night' },
            { text: 'kesho asubuhi', en: 'tomorrow morning' },
          ],
        },
        {
          heading: 'Everyday activities',
          body: 'These are useful first-person forms. Ninasoma can mean “I study” or “I read,” depending on what follows it. Nyumbani means at home or homeward.',
          examples: [
            { text: 'Ninakunywa chai.', en: 'I drink tea.' },
            { text: 'Ninafanya kazi.', en: 'I work.' },
            { text: 'Ninasoma Kiswahili.', en: 'I study Swahili.' },
            { text: 'Ninapumzika nyumbani.', en: 'I rest at home.' },
            { text: 'Ninalala.', en: 'I sleep.' },
          ],
        },
        {
          heading: 'Make a simple schedule',
          body: 'Put a day and part of the day before an activity. A separate word for English “on” or “in” is not needed here. Siku ya Jumatatu is another way to say “on Monday.”',
          examples: [
            {
              text: 'Jumatatu asubuhi ninasoma Kiswahili.',
              en: 'On Monday morning I study Swahili.',
            },
            {
              text: 'Siku ya Jumanne jioni ninapumzika nyumbani.',
              en: 'On Tuesday evening I rest at home.',
            },
          ],
        },
        {
          heading: 'One activity in three times',
          body: 'In these first-person forms, ni- means “I”; -li- marks past, -na- present, and -ta- future. Ninasoma can describe a present action or a routine. Keep the forms together as one word.',
          examples: [
            { text: 'Jana nilisoma Kiswahili.', en: 'Yesterday I studied Swahili.' },
            { text: 'Leo ninasoma Kiswahili.', en: 'Today I am studying Swahili.' },
            { text: 'Kesho nitasoma Kiswahili.', en: 'Tomorrow I will study Swahili.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-4-vocab-monday',
          type: 'choice',
          prompt: 'Which day is Jumatatu?',
          options: ['Monday', 'Tuesday', 'Wednesday', 'Saturday'],
          answer: 'Monday',
          explanation: 'Jumatatu is Monday; Jumanne is Tuesday and Jumatano is Wednesday.',
        },
        {
          id: 'unit-4-vocab-tomorrow',
          type: 'choice',
          prompt: 'Which word means “tomorrow”?',
          options: ['kesho', 'jana', 'leo', 'usiku'],
          answer: 'kesho',
          explanation: 'Kesho is tomorrow, jana is yesterday, and leo is today.',
        },
        {
          id: 'unit-4-vocab-friday',
          type: 'text',
          prompt: 'Write the Swahili name for Friday, as one word.',
          answer: ['Ijumaa'],
          explanation: 'Ijumaa is Friday; Alhamisi is Thursday and Jumamosi is Saturday.',
        },
        {
          id: 'unit-4-vocab-night',
          type: 'boolean',
          prompt: 'Usiku means “at night.”',
          answer: true,
          explanation: 'Usiku means night or at night; jioni means evening.',
        },
        {
          id: 'unit-4-vocab-schedule',
          type: 'choice',
          prompt: 'What does “Jumanne jioni ninapumzika nyumbani” mean?',
          options: [
            'On Tuesday evening I rest at home.',
            'On Tuesday morning I work at home.',
            'On Monday evening I study Swahili.',
            'On Wednesday night I drink tea.',
          ],
          answer: 'On Tuesday evening I rest at home.',
          explanation:
            'Jumanne is Tuesday, jioni is evening, ninapumzika is “I rest,” and nyumbani is “at home.”',
        },
        {
          id: 'unit-4-vocab-future',
          type: 'choice',
          prompt: 'Which sentence means “Tomorrow I will study Swahili”?',
          options: [
            'Kesho nitasoma Kiswahili.',
            'Jana nilisoma Kiswahili.',
            'Leo ninasoma Kiswahili.',
            'Kesho nitapumzika nyumbani.',
          ],
          answer: 'Kesho nitasoma Kiswahili.',
          explanation:
            'Kesho means tomorrow and nitasoma means “I will study.” Nilisoma is past; ninasoma is present.',
        },
      ],
    },
    {
      id: 'unit-4-vocabulary-months-and-dates',
      title: 'Months and simple dates',
      skill: 'Vocabulary',
      duration: 18,
      intro:
        'Learn the months and use familiar numbers to read simple calendar dates. Finish with a cautious introduction to two morning hours.',
      explanation: [
        {
          heading: 'January to June',
          body: 'Mwezi means month. Here are the first six months of the calendar year. Months are also commonly named by number: mwezi wa kwanza is the first month and mwezi wa pili the second.',
          examples: [
            { text: 'Januari', en: 'January' },
            { text: 'Februari', en: 'February' },
            { text: 'Machi', en: 'March' },
            { text: 'Aprili', en: 'April' },
            { text: 'Mei', en: 'May' },
            { text: 'Juni', en: 'June' },
            { text: 'mwezi wa kwanza', en: 'January / the first month' },
            { text: 'mwezi wa pili', en: 'February / the second month' },
          ],
        },
        {
          heading: 'July to December',
          body: 'These are the remaining six months. Notice that Juni is June and Julai is July. Desemba is also spelled Disemba.',
          examples: [
            { text: 'Julai', en: 'July' },
            { text: 'Agosti', en: 'August' },
            { text: 'Septemba', en: 'September' },
            { text: 'Oktoba', en: 'October' },
            { text: 'Novemba', en: 'November' },
            { text: 'Desemba / Disemba', en: 'December' },
          ],
        },
        {
          heading: 'Say a calendar date',
          body: 'Tarehe means date. One way to give a date is tarehe, the day number, then mwezi wa and the month name. These examples do not specify a year.',
          examples: [
            { text: 'mwezi wa Juni', en: 'the month of June' },
            { text: 'tarehe tano mwezi wa Juni', en: 'June 5 / the fifth of June' },
            {
              text: 'tarehe kumi na mbili mwezi wa Machi',
              en: 'March 12 / the twelfth of March',
            },
          ],
        },
        {
          heading: 'A first look at morning hours',
          body: 'In the traditional Swahili clock, the daytime count starts around 6 a.m.; the first hour is 7 a.m. This is different from reading the number as an English clock hour. People may use different conventions, so confirm which clock is meant when arranging a time. For now, our schedules use broad parts of the day; other clock times come later.',
          examples: [
            { text: 'saa moja asubuhi', en: '7 a.m. in the traditional Swahili clock' },
            { text: 'saa mbili asubuhi', en: '8 a.m. in the traditional Swahili clock' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-4-calendar-march',
          type: 'choice',
          prompt: 'Which month is Machi?',
          options: ['March', 'May', 'June', 'December'],
          answer: 'March',
          explanation: 'Machi is March; Mei is May and Juni is June.',
        },
        {
          id: 'unit-4-calendar-july',
          type: 'text',
          prompt: 'Which month comes after Juni? Write its Swahili name as one word.',
          answer: ['Julai'],
          explanation: 'Juni is June; the following month is Julai, July.',
        },
        {
          id: 'unit-4-calendar-numbered-month',
          type: 'boolean',
          prompt: 'Mwezi wa pili is another way to say February.',
          answer: true,
          explanation: 'Mwezi wa pili means “the second month,” February.',
        },
        {
          id: 'unit-4-calendar-june-date',
          type: 'choice',
          prompt: 'What date is “tarehe tano mwezi wa Juni”?',
          options: ['June 5', 'May 6', 'June 10', 'July 5'],
          answer: 'June 5',
          explanation: 'Tarehe tano is the fifth day and mwezi wa Juni is the month of June.',
        },
        {
          id: 'unit-4-calendar-day-number',
          type: 'text',
          prompt:
            'Complete “tarehe ___ mwezi wa Machi” for March 12. Write the Swahili words for twelve.',
          answer: ['kumi na mbili'],
          explanation: 'Kumi na mbili is twelve, so the complete date is March 12.',
        },
        {
          id: 'unit-4-calendar-morning-hour',
          type: 'choice',
          prompt: 'In the traditional Swahili clock, what time is “saa mbili asubuhi”?',
          options: ['8 a.m.', '2 a.m.', '7 a.m.', '8 p.m.'],
          answer: '8 a.m.',
          explanation:
            'The traditional daytime count starts around 6 a.m.; saa mbili asubuhi is 8 a.m., not 2 a.m.',
        },
      ],
    },
    {
      id: 'unit-4-reading-a-weekly-routine',
      title: 'Read Amina’s routine',
      skill: 'Reading',
      duration: 18,
      intro:
        'Read Amina’s short schedule. Notice the difference between her Monday routine, yesterday, and tomorrow.',
      explanation: [
        {
          heading: 'Read the schedule',
          body: 'Read the Swahili first, then check the English. Kila means “every.”',
          examples: [
            {
              text: 'Habari! Mimi ni Amina. Leo ni Jumatatu. Kila Jumatatu, asubuhi ninakunywa chai. Mchana ninafanya kazi. Jioni ninasoma Kiswahili. Usiku ninalala. Jana, Jumapili, nilisoma Kiswahili. Kesho, Jumanne, nitapumzika nyumbani.',
              en: 'Hello! I am Amina. Today is Monday. Every Monday, in the morning I drink tea. In the afternoon I work. In the evening I study Swahili. At night I sleep. Yesterday, Sunday, I studied Swahili. Tomorrow, Tuesday, I will rest at home.',
            },
          ],
        },
        {
          heading: 'Follow the schedule',
          body: 'Kila Jumatatu introduces Amina’s Monday routine. The following parts of the day describe that routine too. Jana refers to the Sunday before today; kesho refers to the Tuesday after today.',
          examples: [
            { text: 'Mchana ninafanya kazi.', en: 'In the afternoon I work.' },
            { text: 'Jioni ninasoma Kiswahili.', en: 'In the evening I study Swahili.' },
          ],
        },
        {
          heading: 'Past and future',
          body: 'Nilisoma tells you that the studying happened yesterday. Nitapumzika tells you Amina will rest tomorrow; nyumbani tells you where.',
          examples: [
            { text: 'Jana nilisoma Kiswahili.', en: 'Yesterday I studied Swahili.' },
            { text: 'Kesho nitapumzika nyumbani.', en: 'Tomorrow I will rest at home.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-4-reading-morning',
          type: 'choice',
          prompt: 'What does Amina drink on Monday morning?',
          options: ['Tea', 'Water', 'Milk', 'Coffee'],
          answer: 'Tea',
          explanation: 'Amina says “asubuhi ninakunywa chai”: in the morning she drinks tea.',
        },
        {
          id: 'unit-4-reading-afternoon',
          type: 'choice',
          prompt: 'When does Amina work in her Monday routine?',
          options: ['In the afternoon', 'In the morning', 'In the evening', 'At night'],
          answer: 'In the afternoon',
          explanation: '“Mchana ninafanya kazi” says that she works in the afternoon.',
        },
        {
          id: 'unit-4-reading-evening',
          type: 'boolean',
          prompt: 'In her Monday routine, Amina studies Swahili in the evening.',
          answer: true,
          explanation: '“Jioni ninasoma Kiswahili” means “In the evening I study Swahili.”',
        },
        {
          id: 'unit-4-reading-yesterday',
          type: 'choice',
          prompt: 'According to Amina, what day was yesterday?',
          options: ['Sunday', 'Monday', 'Tuesday', 'Saturday'],
          answer: 'Sunday',
          explanation: 'Amina says “Jana, Jumapili”: yesterday was Sunday.',
        },
        {
          id: 'unit-4-reading-tomorrow',
          type: 'choice',
          prompt: 'What will Amina do tomorrow, Tuesday?',
          options: [
            'Rest at home',
            'Work in the afternoon',
            'Drink tea in the morning',
            'Study Swahili in the evening',
          ],
          answer: 'Rest at home',
          explanation:
            '“Kesho, Jumanne, nitapumzika nyumbani” says she will rest at home tomorrow, Tuesday.',
        },
        {
          id: 'unit-4-reading-studied',
          type: 'text',
          prompt:
            'Which one Swahili word in the passage means “I studied” when Amina talks about yesterday?',
          answer: ['nilisoma'],
          explanation:
            'Nilisoma means “I studied.” The -li- in this form marks the past, matching jana, yesterday.',
        },
      ],
    },
    {
      id: 'unit-4-listening-jumas-plans',
      title: 'Listen to Juma’s plans',
      skill: 'Listening',
      duration: 16,
      intro:
        'Listen for what Juma did, what he is doing, and what he plans to do. Open the transcript to check your answers.',
      explanation: [
        {
          heading: 'Listen for the days',
          body: 'Juma talks on Friday. Listen for Alhamisi, Ijumaa, Jumamosi, and Jumapili: Thursday, Friday, Saturday, and Sunday.',
          examples: [
            { text: 'Leo ni Ijumaa.', en: 'Today is Friday.' },
            { text: 'Kesho ni Jumamosi.', en: 'Tomorrow is Saturday.' },
          ],
        },
        {
          heading: 'Listen for activities',
          body: 'Ninakunywa chai means “I am drinking tea.” In nitafanya kazi, nita- marks the future: “I will work.” Nitapumzika means “I will rest.”',
          examples: [
            { text: 'Ninakunywa chai.', en: 'I am drinking tea.' },
            { text: 'Mchana nitafanya kazi.', en: 'In the afternoon I will work.' },
            { text: 'Nitapumzika nyumbani.', en: 'I will rest at home.' },
          ],
        },
      ],
      audio: {
        text: 'Habari! Mimi ni Juma. Leo ni Ijumaa. Jana, Alhamisi, nilisoma Kiswahili. Leo asubuhi ninakunywa chai. Leo mchana nitafanya kazi. Kesho, Jumamosi, nitapumzika nyumbani. Jumapili asubuhi nitasoma Kiswahili.',
        translation:
          'Hello! I am Juma. Today is Friday. Yesterday, Thursday, I studied Swahili. This morning I am drinking tea. This afternoon I will work. Tomorrow, Saturday, I will rest at home. On Sunday morning I will study Swahili.',
      },
      exercises: [
        {
          id: 'unit-4-listening-today',
          type: 'choice',
          prompt: 'What day is it when Juma speaks?',
          options: ['Friday', 'Thursday', 'Saturday', 'Sunday'],
          answer: 'Friday',
          explanation: 'Juma says “Leo ni Ijumaa”: today is Friday.',
        },
        {
          id: 'unit-4-listening-yesterday',
          type: 'boolean',
          prompt: 'Juma says that he studied Swahili yesterday, Thursday.',
          answer: true,
          explanation:
            '“Jana, Alhamisi, nilisoma Kiswahili” says he studied Swahili yesterday, Thursday.',
        },
        {
          id: 'unit-4-listening-drink',
          type: 'choice',
          prompt: 'What is Juma drinking this morning?',
          options: ['Tea', 'Water', 'Milk', 'Coffee'],
          answer: 'Tea',
          explanation: '“Leo asubuhi ninakunywa chai” says he is drinking tea this morning.',
        },
        {
          id: 'unit-4-listening-work',
          type: 'choice',
          prompt: 'When will Juma work?',
          options: ['This afternoon', 'Yesterday evening', 'Tomorrow morning', 'Sunday night'],
          answer: 'This afternoon',
          explanation: '“Leo mchana nitafanya kazi” means “This afternoon I will work.”',
        },
        {
          id: 'unit-4-listening-rest-place',
          type: 'text',
          prompt:
            'What one Swahili word does Juma use for where he will rest tomorrow? Write the word for “at home.”',
          answer: ['nyumbani'],
          explanation: 'Nyumbani means “at home”; Juma says “nitapumzika nyumbani.”',
        },
        {
          id: 'unit-4-listening-sunday',
          type: 'choice',
          prompt: 'When will Juma study Swahili again?',
          options: ['Sunday morning', 'Saturday evening', 'Friday night', 'Thursday afternoon'],
          answer: 'Sunday morning',
          explanation:
            '“Jumapili asubuhi nitasoma Kiswahili” means he will study Swahili on Sunday morning.',
        },
      ],
    },
    {
      id: 'unit-4-writing-my-schedule',
      title: 'Write a simple schedule',
      skill: 'Writing',
      duration: 18,
      intro:
        'Write on paper or in your own notes. These practice activities are not automatically graded.',
      explanation: [
        {
          heading: 'Write the days around today',
          body: 'Start with a day you choose as today. Use jana for the day before and kesho for the day after.',
          examples: [
            { text: 'Jana ilikuwa Jumatatu.', en: 'Yesterday was Monday.' },
            { text: 'Leo ni Jumanne.', en: 'Today is Tuesday.' },
            { text: 'Kesho ni Jumatano.', en: 'Tomorrow is Wednesday.' },
          ],
        },
        {
          heading: 'Write a regular schedule',
          body: 'Name a day and a part of the day, then add a present-tense activity. These examples describe a regular routine, not exact clock times.',
          examples: [
            {
              text: 'Jumatatu asubuhi ninasoma Kiswahili.',
              en: 'On Monday morning I study Swahili.',
            },
            {
              text: 'Jumanne jioni ninapumzika nyumbani.',
              en: 'On Tuesday evening I rest at home.',
            },
          ],
        },
        {
          heading: 'Add yesterday and tomorrow',
          body: 'For studying Swahili, use nilisoma for yesterday and nitasoma for tomorrow. You can add a part of the day to either sentence.',
          examples: [
            { text: 'Jana jioni nilisoma Kiswahili.', en: 'Yesterday evening I studied Swahili.' },
            {
              text: 'Kesho asubuhi nitasoma Kiswahili.',
              en: 'Tomorrow morning I will study Swahili.',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-4-writing-weekdays',
          type: 'continue',
          prompt:
            'Without looking, write the seven Swahili weekday names with their English meanings. Check spelling and order against the vocabulary lesson, then correct any mistakes.',
        },
        {
          id: 'unit-4-writing-three-days',
          type: 'continue',
          prompt:
            'Imagine today is Thursday. Write three sentences: what day yesterday was, what day today is, and what day tomorrow is. Use Jana ilikuwa, Leo ni, and Kesho ni; then check the day names.',
        },
        {
          id: 'unit-4-writing-routine',
          type: 'continue',
          prompt:
            'Write a regular two-day schedule with a morning or afternoon activity and an evening or night activity for each day. Use the activity phrases from the vocabulary lesson and do not use exact clock times.',
        },
        {
          id: 'unit-4-writing-past-future',
          type: 'continue',
          prompt:
            'Write one real or imagined sentence about studying Swahili yesterday and another about studying tomorrow. Add a part of the day to each. Check that you used nilisoma for the past and nitasoma for the future.',
        },
      ],
    },
  ],
  summary: {
    title: 'Review: days and routines',
    points: [
      'Jumatatu, Jumanne, Jumatano, Alhamisi, Ijumaa, Jumamosi, and Jumapili are Monday through Sunday.',
      'Jana means yesterday, leo today, and kesho tomorrow. Leo ni Jumatatu means “Today is Monday.”',
      'The months are Januari, Februari, Machi, Aprili, Mei, Juni, Julai, Agosti, Septemba, Oktoba, Novemba, and Desemba.',
      'Months can also be named by number: mwezi wa kwanza is January and mwezi wa pili is February. Desemba is also spelled Disemba.',
      'Tarehe tano mwezi wa Juni is June 5: tarehe introduces the day number and mwezi wa introduces the month.',
      'Asubuhi is morning, mchana is daytime or afternoon, jioni is evening, and usiku is night.',
      'A day and part of the day can appear together: Jumatatu asubuhi means “on Monday morning.” Siku ya Jumatatu is another way to say “on Monday.”',
      'Ninakunywa chai means “I drink tea,” ninafanya kazi means “I work,” and ninapumzika nyumbani means “I rest at home.”',
      'Nilisoma means “I studied,” ninasoma means “I study” or “I am studying,” and nitasoma means “I will study.”',
      'In the traditional Swahili clock, saa moja asubuhi is 7 a.m. and saa mbili asubuhi is 8 a.m. Confirm the convention when arranging a time.',
      'Use a weekday and part of the day to make a simple schedule without giving an exact clock time.',
    ],
  },
  exam: {
    id: 'unit-4-exam',
    title: 'Unit 4 review',
    exercises: [
      {
        id: 'unit-4-exam-friday',
        type: 'choice',
        prompt: 'Which Swahili word means Friday?',
        options: ['Ijumaa', 'Alhamisi', 'Jumamosi', 'Jumapili'],
        answer: 'Ijumaa',
        explanation: 'Ijumaa is Friday; Alhamisi is Thursday and Jumamosi is Saturday.',
      },
      {
        id: 'unit-4-exam-saturday',
        type: 'text',
        prompt: 'Write the Swahili name for Saturday, as one word.',
        answer: ['Jumamosi'],
        explanation: 'Jumamosi is Saturday; Jumapili is Sunday.',
      },
      {
        id: 'unit-4-exam-february',
        type: 'choice',
        prompt: 'Which Swahili month name means February?',
        options: ['Februari', 'Januari', 'Aprili', 'Mei'],
        answer: 'Februari',
        explanation: 'Februari is February; Januari is January and Aprili is April.',
      },
      {
        id: 'unit-4-exam-month-after-june',
        type: 'text',
        prompt: 'Write the Swahili name of the month after Juni, as one word.',
        answer: ['Julai'],
        explanation: 'Juni is June, and Julai is July, the following month.',
      },
      {
        id: 'unit-4-exam-calendar-date',
        type: 'choice',
        prompt: 'What date is “tarehe kumi na mbili mwezi wa Machi”?',
        options: ['March 12', 'March 2', 'December 3', 'June 12'],
        answer: 'March 12',
        explanation: 'Kumi na mbili is twelve and mwezi wa Machi is the month of March.',
      },
      {
        id: 'unit-4-exam-june-date',
        type: 'boolean',
        prompt: '“Tarehe tano mwezi wa Juni” means June 5.',
        answer: true,
        explanation: 'Tano is five and Juni is June, so this date is June 5.',
      },
      {
        id: 'unit-4-exam-tomorrow',
        type: 'choice',
        prompt: 'If today is Jumatano, what day is kesho?',
        options: ['Alhamisi', 'Jumanne', 'Ijumaa', 'Jumamosi'],
        answer: 'Alhamisi',
        explanation:
          'Jumatano is Wednesday and kesho means tomorrow, so the next day is Alhamisi, Thursday.',
      },
      {
        id: 'unit-4-exam-yesterday',
        type: 'choice',
        prompt: 'If today is Jumatatu, what day was jana?',
        options: ['Jumapili', 'Jumanne', 'Jumamosi', 'Ijumaa'],
        answer: 'Jumapili',
        explanation:
          'Jumatatu is Monday and jana means yesterday; the previous day was Jumapili, Sunday.',
      },
      {
        id: 'unit-4-exam-afternoon',
        type: 'choice',
        prompt: 'Which word can mean “in the afternoon”?',
        options: ['mchana', 'asubuhi', 'jioni', 'usiku'],
        answer: 'mchana',
        explanation:
          'Mchana can mean daytime or afternoon; asubuhi is morning and jioni is evening.',
      },
      {
        id: 'unit-4-exam-evening',
        type: 'boolean',
        prompt: '“Jumanne jioni” means “Tuesday morning.”',
        answer: false,
        explanation: 'Jumanne is Tuesday, but jioni is evening; morning is asubuhi.',
      },
      {
        id: 'unit-4-exam-schedule',
        type: 'choice',
        prompt:
          'Read: “Ijumaa asubuhi ninakunywa chai. Ijumaa mchana ninafanya kazi.” What does the speaker do on Friday afternoon?',
        options: ['Works', 'Drinks tea', 'Studies Swahili', 'Rests at home'],
        answer: 'Works',
        explanation: '“Ijumaa mchana ninafanya kazi” means “On Friday afternoon I work.”',
      },
      {
        id: 'unit-4-exam-past',
        type: 'text',
        prompt:
          'Complete “Jana ___ Kiswahili” to say “Yesterday I studied Swahili.” Write the one missing Swahili word.',
        answer: ['nilisoma'],
        explanation: 'Nilisoma means “I studied”; -li- marks past time in this first-person form.',
      },
      {
        id: 'unit-4-exam-future',
        type: 'choice',
        prompt: 'What does “Kesho nitasoma Kiswahili” mean?',
        options: [
          'Tomorrow I will study Swahili.',
          'Yesterday I studied Swahili.',
          'Today I am studying Swahili.',
          'Tomorrow I will rest at home.',
        ],
        answer: 'Tomorrow I will study Swahili.',
        explanation: 'Kesho means tomorrow, and nitasoma means “I will study.”',
      },
      {
        id: 'unit-4-exam-rest',
        type: 'boolean',
        prompt: '“Usiku ninapumzika nyumbani” means “At night I rest at home.”',
        answer: true,
        explanation: 'Usiku is at night, ninapumzika is “I rest,” and nyumbani is “at home.”',
      },
    ],
  },
};
