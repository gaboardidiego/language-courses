export const unit7 = {
  id: 'unit-7',
  title: 'Numbers, prices, and time',
  subtitle: 'Count further and arrange a meeting',
  overview:
    'Extend familiar numbers to practical prices, read whole-hour Swahili clock times, and use both in a short exchange.',
  lessons: [
    {
      id: 'unit-7-numbers-vocabulary',
      title: 'Numbers beyond twenty',
      skill: 'Vocabulary',
      duration: 16,
      intro: 'Use tens, hundreds, and thousands to understand everyday amounts.',
      explanation: [
        {
          heading: 'Count in tens',
          body: 'Twenty is ishirini, thirty thelathini, forty arobaini, fifty hamsini, sixty sitini, seventy sabini, eighty themanini, and ninety tisini. Add na and a counting number for an amount between tens.',
          examples: [
            { text: 'ishirini na moja', en: '21' },
            { text: 'thelathini na tano', en: '35' },
            { text: 'arobaini na mbili', en: '42' },
            { text: 'hamsini', en: '50' },
          ],
        },
        {
          heading: 'Hundreds and thousands',
          body: 'Mia is hundred and elfu is thousand. In these examples, the multiplier follows mia or elfu; add na before the remaining tens or units. Prices are imaginary and shilingi is the currency unit, not a promise about any actual price.',
          examples: [
            { text: 'mia moja', en: '100' },
            { text: 'mia mbili na hamsini', en: '250' },
            { text: 'elfu moja', en: '1,000' },
            { text: 'elfu mbili na mia tano', en: '2,500' },
            { text: 'shilingi elfu mbili', en: '2,000 shillings' },
          ],
        },
        {
          heading: 'Ask the price',
          body: 'Use bei gani to ask a price. Listen to the entire amount rather than only the first number.',
          examples: [
            { text: 'Mkate ni bei gani?', en: 'How much is the bread?' },
            { text: 'Ni shilingi elfu mbili na mia tano.', en: 'It is 2,500 shillings.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-7-number-35',
          type: 'text',
          prompt: 'Write “thelathini na tano” in digits.',
          answer: ['35'],
          explanation: 'Thelathini is thirty and tano is five.',
        },
        {
          id: 'unit-7-number-42',
          type: 'choice',
          prompt: 'Which number is 42?',
          options: ['arobaini na mbili', 'ishirini na nne', 'arobaini na nne', 'hamsini na mbili'],
          answer: 'arobaini na mbili',
          explanation: 'Arobaini is forty and mbili is two.',
        },
        {
          id: 'unit-7-number-250',
          type: 'choice',
          prompt: 'What is “mia mbili na hamsini”?',
          options: ['250', '205', '2,050', '150'],
          answer: '250',
          explanation: 'Mia mbili is 200 and hamsini is 50.',
        },
        {
          id: 'unit-7-number-2500',
          type: 'text',
          prompt:
            'A price is “shilingi elfu mbili na mia tano.” Write the amount in digits without a comma.',
          answer: ['2500'],
          explanation: 'Elfu mbili is 2,000 and mia tano is 500.',
        },
        {
          id: 'unit-7-number-1000',
          type: 'boolean',
          prompt: '“Elfu moja” is 100.',
          answer: false,
          explanation: 'Elfu moja is 1,000; mia moja is 100.',
        },
      ],
    },
    {
      id: 'unit-7-time-vocabulary',
      title: 'Tell the time',
      skill: 'Vocabulary',
      duration: 16,
      intro: 'Ask for and give whole hours using the traditional Swahili clock.',
      explanation: [
        {
          heading: 'The clock starts at six',
          body: 'Saa ngapi? asks “What time?” On the traditional Swahili clock the count starts around 6 a.m. and 6 p.m.: saa moja is the first hour after six, so it corresponds to 7 on a 12-hour clock. The hour number is six hours apart from the English 12-hour clock. Add a part of day to make the meaning clear.',
          examples: [
            { text: 'Saa ngapi?', en: 'What time?' },
            { text: 'saa moja asubuhi', en: '7 a.m.' },
            { text: 'saa tatu asubuhi', en: '9 a.m.' },
            { text: 'saa sita mchana', en: 'noon (12 p.m.)' },
            { text: 'saa tisa alasiri', en: '3 p.m.' },
            { text: 'saa moja usiku', en: '7 p.m.' },
            { text: 'saa sita usiku', en: 'midnight (12 a.m.)' },
          ],
        },
        {
          heading: 'Make an arrangement',
          body: 'Alasiri means afternoon. Tutaonana means “we will see each other.” Specify the day and part of day, and confirm the clock convention when arranging a time: speakers may also use an international clock.',
          examples: [
            { text: 'Tutaonana saa tatu asubuhi.', en: 'We will see each other at 9 a.m.' },
            { text: 'Kesho saa tisa alasiri.', en: 'Tomorrow at 3 p.m.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-7-time-question',
          type: 'choice',
          prompt: 'Which question asks “What time?”',
          options: ['Saa ngapi?', 'Unaitwa nani?', 'Duka liko wapi?', 'Mkate ni bei gani?'],
          answer: 'Saa ngapi?',
          explanation: 'Saa ngapi? asks what time.',
        },
        {
          id: 'unit-7-time-morning',
          type: 'choice',
          prompt: 'In the traditional Swahili clock, what time is “saa tatu asubuhi”?',
          options: ['9 a.m.', '3 a.m.', '9 p.m.', '3 p.m.'],
          answer: '9 a.m.',
          explanation: 'Saa tatu is the third hour after six; asubuhi specifies morning.',
        },
        {
          id: 'unit-7-time-noon',
          type: 'boolean',
          prompt: 'In the traditional Swahili clock, “saa sita mchana” is noon.',
          answer: true,
          explanation: 'Saa sita is six hours after six, and mchana specifies daytime.',
        },
        {
          id: 'unit-7-time-evening',
          type: 'choice',
          prompt: 'In the traditional Swahili clock, which expression means 7 p.m.?',
          options: ['saa moja usiku', 'saa moja asubuhi', 'saa saba usiku', 'saa sita mchana'],
          answer: 'saa moja usiku',
          explanation: 'Saa moja is one hour after six; usiku specifies the evening or night.',
        },
        {
          id: 'unit-7-time-midnight',
          type: 'choice',
          prompt: 'What does “saa sita usiku” mean on the traditional Swahili clock?',
          options: ['midnight', 'noon', '6 p.m.', '7 p.m.'],
          answer: 'midnight',
          explanation: 'Saa sita is six hours after six; usiku indicates night.',
        },
      ],
    },
    {
      id: 'unit-7-listening-market-meeting',
      title: 'Listen for a price and a time',
      skill: 'Listening',
      duration: 14,
      intro:
        'Listen to a short shop exchange and meeting plan, or use the transcript if audio is unavailable.',
      explanation: [
        {
          heading: 'Listen for the amount',
          body: 'Asha asks the price of bread. The seller gives an imaginary amount in shillings.',
          examples: [
            { text: 'Mkate ni bei gani?', en: 'How much is the bread?' },
            { text: 'Ni shilingi elfu mbili.', en: 'It is 2,000 shillings.' },
          ],
        },
        {
          heading: 'Listen for the meeting',
          body: 'Kesho means tomorrow. The meeting time uses the traditional Swahili clock and includes asubuhi to specify morning.',
          examples: [
            {
              text: 'Tutaonana kesho saa tatu asubuhi.',
              en: 'We will see each other tomorrow at 9 a.m.',
            },
          ],
        },
      ],
      audio: {
        text: 'Asha: Habari! Mkate ni bei gani? Muuzaji: Ni shilingi elfu mbili. Asha: Naomba mkate, tafadhali. Muuzaji: Sawa. Asha: Asante. Juma: Tutaonana kesho saa tatu asubuhi. Asha: Sawa, kwaheri!',
        translation:
          'Asha: Hello! How much is the bread? Seller: It is 2,000 shillings. Asha: May I have bread, please? Seller: All right. Asha: Thank you. Juma: We will see each other tomorrow at 9 a.m. Asha: All right, goodbye!',
      },
      exercises: [
        {
          id: 'unit-7-listening-item',
          type: 'choice',
          prompt: 'What does Asha ask to buy?',
          options: ['Bread', 'Tea', 'Water', 'A banana'],
          answer: 'Bread',
          explanation: 'Asha asks for mkate, bread.',
        },
        {
          id: 'unit-7-listening-price',
          type: 'text',
          prompt: 'How many shillings is the bread? Write the amount in digits without a comma.',
          answer: ['2000'],
          explanation: 'Elfu mbili means 2,000.',
        },
        {
          id: 'unit-7-listening-day',
          type: 'choice',
          prompt: 'When will Asha and Juma see each other?',
          options: ['Tomorrow', 'Today', 'Yesterday', 'The dialogue does not say'],
          answer: 'Tomorrow',
          explanation: 'Juma says kesho, tomorrow.',
        },
        {
          id: 'unit-7-listening-time',
          type: 'choice',
          prompt: 'What time is the meeting on an English 12-hour clock?',
          options: ['9 a.m.', '3 a.m.', '9 p.m.', '3 p.m.'],
          answer: '9 a.m.',
          explanation: 'Saa tatu asubuhi is 9 a.m. on the traditional Swahili clock.',
        },
      ],
    },
    {
      id: 'unit-7-writing-plans',
      title: 'Write prices and plans',
      skill: 'Writing',
      duration: 12,
      intro: 'Write on paper or in your notes. These activities are not automatically graded.',
      explanation: [
        {
          heading: 'Make a simple plan',
          body: 'Choose a day and whole hour. Specify the part of day and use the traditional Swahili clock in your answer.',
          examples: [
            {
              text: 'Tutaonana Jumatatu saa tatu asubuhi.',
              en: 'We will see each other Monday at 9 a.m.',
            },
            {
              text: 'Tutaonana kesho saa tisa alasiri.',
              en: 'We will see each other tomorrow at 3 p.m.',
            },
          ],
        },
        {
          heading: 'Practise a price',
          body: 'Use an imaginary price and write the number in words. Review the numbers lesson if necessary.',
          examples: [
            {
              text: 'Mkate ni bei gani? Ni shilingi elfu mbili.',
              en: 'How much is the bread? It is 2,000 shillings.',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-7-writing-prices',
          type: 'continue',
          prompt:
            'Write a question about the price of bread and an answer with an imaginary price of 2,500 shillings in Swahili words.',
        },
        {
          id: 'unit-7-writing-meeting',
          type: 'continue',
          prompt:
            'Write two meeting plans, one for 9 a.m. on Monday and one for 3 p.m. tomorrow, using traditional Swahili time and a part of day.',
        },
        {
          id: 'unit-7-writing-dialogue',
          type: 'continue',
          prompt:
            'Write a short shop conversation using a greeting, a price question, an amount, a polite request, and thanks.',
        },
      ],
    },
  ],
  summary: {
    title: 'Review: numbers, prices, and time',
    points: [
      'Ishirini, thelathini, arobaini, hamsini, sitini, sabini, themanini, and tisini are 20 through 90 in tens.',
      'Add na and the units: thelathini na tano is 35. Mia mbili na hamsini is 250; elfu mbili na mia tano is 2,500.',
      'Mkate ni bei gani? asks the price of bread. Ni shilingi elfu mbili means 2,000 shillings.',
      'Saa ngapi? asks what time. Traditional Swahili hours count from around 6 a.m. and 6 p.m., so saa tatu asubuhi is 9 a.m.',
      'Saa sita mchana is noon, saa moja usiku is 7 p.m., and saa sita usiku is midnight. Confirm the convention when making plans.',
      'Tutaonana kesho saa tisa alasiri means “We will see each other tomorrow at 3 p.m.”',
    ],
  },
  exam: {
    id: 'unit-7-exam',
    title: 'Unit 7 review',
    exercises: [
      {
        id: 'unit-7-exam-tens',
        type: 'choice',
        prompt: 'Which number is “arobaini na mbili”?',
        options: ['42', '24', '40', '52'],
        answer: '42',
        explanation: 'Arobaini is forty and mbili is two.',
      },
      {
        id: 'unit-7-exam-hundreds',
        type: 'text',
        prompt: 'Write “mia mbili na hamsini” in digits.',
        answer: ['250'],
        explanation: 'Mia mbili is 200 and hamsini is 50.',
      },
      {
        id: 'unit-7-exam-price',
        type: 'choice',
        prompt: 'How much is “shilingi elfu mbili na mia tano”?',
        options: ['2,500 shillings', '250 shillings', '2,050 shillings', '500 shillings'],
        answer: '2,500 shillings',
        explanation: 'Elfu mbili is 2,000 and mia tano is 500.',
      },
      {
        id: 'unit-7-exam-morning',
        type: 'choice',
        prompt: 'In the traditional Swahili clock, what is “saa tatu asubuhi”?',
        options: ['9 a.m.', '3 a.m.', '9 p.m.', '3 p.m.'],
        answer: '9 a.m.',
        explanation: 'Saa tatu is three hours after six and asubuhi specifies morning.',
      },
      {
        id: 'unit-7-exam-midnight',
        type: 'boolean',
        prompt: '“Saa sita usiku” means midnight on the traditional Swahili clock.',
        answer: true,
        explanation: 'Saa sita is six hours after six, and usiku specifies night.',
      },
      {
        id: 'unit-7-exam-plan',
        type: 'choice',
        prompt: 'What does “Tutaonana kesho saa tisa alasiri” mean?',
        options: [
          'We will see each other tomorrow at 3 p.m.',
          'We will see each other today at 9 a.m.',
          'We saw each other yesterday at 3 p.m.',
          'We will see each other tomorrow at 9 p.m.',
        ],
        answer: 'We will see each other tomorrow at 3 p.m.',
        explanation:
          'Kesho is tomorrow, and saa tisa alasiri is 3 p.m. in traditional Swahili time.',
      },
    ],
  },
};
