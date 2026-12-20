export const italianUnit3 = {
  id: 'it-unit-3',
  title: 'Everyday routines',
  subtitle: 'Days, times and regular present-tense verbs',
  overview:
    'Talk about a simple week: name days and times, describe routines, and ask and answer questions in the present.',
  lessons: [
    {
      id: 'it-unit-3-routines-vocabulary',
      title: 'Days, times and routines',
      skill: 'Vocabulary',
      duration: 18,
      intro: 'Build a small routine vocabulary and learn three useful present-tense verb patterns.',
      explanation: [
        {
          heading: 'The days of the week',
          body: 'The days are lunedì, martedì, mercoledì, giovedì, venerdì, sabato and domenica: Monday through Sunday. They are normally written with a lowercase initial. Lunedì can mean “on Monday”; il lunedì means “on Mondays” or “every Monday.”',
          examples: [
            { text: 'lunedì', en: 'Monday / on Monday' },
            { text: 'martedì', en: 'Tuesday / on Tuesday' },
            { text: 'mercoledì', en: 'Wednesday / on Wednesday' },
            { text: 'giovedì', en: 'Thursday / on Thursday' },
            { text: 'venerdì', en: 'Friday / on Friday' },
            { text: 'sabato e domenica', en: 'Saturday and Sunday' },
            { text: 'il lunedì', en: 'on Mondays' },
          ],
        },
        {
          heading: 'Whole and half hours',
          body: 'Ask Che ore sono? (“What time is it?”). Say È l’una for one o’clock and Sono le due, Sono le sette, etc. for other hours. Add e mezza for a half hour. To say when something happens, use all’una for one and alle before other hours. La mattina means “in the morning”; la sera means “in the evening.”',
          examples: [
            { text: 'È l’una.', en: 'It is one o’clock.' },
            { text: 'Sono le sette e mezza.', en: 'It is half past seven.' },
            { text: 'alle sette', en: 'at seven o’clock' },
            { text: 'all’una e mezza', en: 'at half past one' },
            { text: 'la mattina / la sera', en: 'in the morning / in the evening' },
          ],
        },
        {
          heading: 'Everyday actions',
          body: 'The infinitives lavorare, studiare, mangiare, parlare, prendere and dormire mean “to work,” “to study,” “to eat,” “to speak,” “to take” and “to sleep.” Prendere un caffè is a natural way to say “to have a coffee.” A casa means “at home.”',
          examples: [
            { text: 'lavorare', en: 'to work' },
            { text: 'studiare', en: 'to study' },
            { text: 'mangiare', en: 'to eat' },
            { text: 'parlare', en: 'to speak' },
            { text: 'prendere', en: 'to take' },
            { text: 'dormire', en: 'to sleep' },
            { text: 'Lavoro la mattina.', en: 'I work in the morning.' },
            { text: 'Studio a casa.', en: 'I study at home.' },
            { text: 'Mangio alle sette.', en: 'I eat at seven.' },
            { text: 'Prendo un caffè.', en: 'I have a coffee.' },
            { text: 'Dormo la sera.', en: 'I sleep in the evening.' },
          ],
        },
        {
          heading: 'In your free time',
          body: 'Nel tempo libero means “in my free time” in these examples. Ascoltare musica means “to listen to music” and leggere un libro means “to read a book.” Learn leggo as a useful whole form of leggere; it does not follow the regular prendere pattern.',
          examples: [
            { text: 'ascoltare musica', en: 'to listen to music' },
            { text: 'leggere un libro', en: 'to read a book' },
            { text: 'Nel tempo libero ascolto musica.', en: 'In my free time I listen to music.' },
            { text: 'Nel tempo libero leggo un libro.', en: 'In my free time I read a book.' },
            { text: 'Nel tempo libero studio italiano.', en: 'In my free time I study Italian.' },
          ],
        },
        {
          heading: 'Three present-tense patterns',
          body: 'The verb ending tells you who does the action, so subject pronouns are often omitted. Here are all six forms of parlare (-are), prendere (-ere) and dormire (-ire). Lui and lei share a form; loro is “they.” Dormire is one -ire pattern: other -ire verbs can follow different patterns.',
          examples: [
            { text: 'io parlo, tu parli, lui/lei parla', en: 'I speak, you speak, he/she speaks' },
            {
              text: 'noi parliamo, voi parlate, loro parlano',
              en: 'we speak, you all speak, they speak',
            },
            { text: 'io prendo, tu prendi, lui/lei prende', en: 'I take, you take, he/she takes' },
            {
              text: 'noi prendiamo, voi prendete, loro prendono',
              en: 'we take, you all take, they take',
            },
            { text: 'io dormo, tu dormi, lui/lei dorme', en: 'I sleep, you sleep, he/she sleeps' },
            {
              text: 'noi dormiamo, voi dormite, loro dormono',
              en: 'we sleep, you all sleep, they sleep',
            },
          ],
        },
        {
          heading: 'Say no and ask',
          body: 'Put non immediately before the verb to make a simple negative. A yes/no question can have the same word order as a statement: use a question mark in writing and a questioning rise in your voice.',
          examples: [
            { text: 'Non lavoro domenica.', en: 'I do not work on Sunday.' },
            { text: 'Parli italiano?', en: 'Do you speak Italian?' },
            {
              text: 'Sì, parlo italiano. / No, non parlo italiano.',
              en: 'Yes, I speak Italian. / No, I do not speak Italian.',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-3-vocabulary-days',
          type: 'choice',
          prompt: 'Which day is Wednesday?',
          options: ['mercoledì', 'martedì', 'giovedì', 'domenica'],
          answer: 'mercoledì',
          explanation: 'Mercoledì is Wednesday; martedì is Tuesday and giovedì is Thursday.',
        },
        {
          id: 'it-unit-3-vocabulary-half-hour',
          type: 'choice',
          prompt: 'How do you say “It is half past seven”?',
          options: [
            'Sono le sette e mezza.',
            'È l’una e mezza.',
            'Sono le sette.',
            'Alle sette e mezza.',
          ],
          answer: 'Sono le sette e mezza.',
          explanation:
            'Sono le sette e mezza tells the time; alle sette e mezza means “at half past seven.”',
        },
        {
          id: 'it-unit-3-vocabulary-we-speak',
          type: 'text',
          prompt: 'Complete “noi ___ italiano” with the present form of parlare.',
          answer: ['parliamo'],
          explanation: 'The noi form of parlare is parliamo.',
        },
        {
          id: 'it-unit-3-vocabulary-they-take',
          type: 'choice',
          prompt: 'Which means “they have a coffee”?',
          options: [
            'Prendono un caffè.',
            'Prendete un caffè.',
            'Prendo un caffè.',
            'Prende un caffè.',
          ],
          answer: 'Prendono un caffè.',
          explanation: 'Prendono is the loro form of prendere.',
        },
        {
          id: 'it-unit-3-vocabulary-sleep',
          type: 'choice',
          prompt: 'Complete “voi ___” with the present form of dormire.',
          options: ['dormite', 'dormiamo', 'dormono', 'dorme'],
          answer: 'dormite',
          explanation: 'Dormite is the voi form: “you all sleep.”',
        },
        {
          id: 'it-unit-3-vocabulary-negation',
          type: 'boolean',
          prompt:
            '“Non ascolto musica nel tempo libero” means “I do not listen to music in my free time.”',
          answer: true,
          explanation:
            'Non before ascolto makes the sentence negative; nel tempo libero means “in my free time.”',
        },
      ],
    },
    {
      id: 'it-unit-3-week-reading',
      title: 'Read about a week',
      skill: 'Reading',
      duration: 14,
      intro: 'Read a short description of Luca’s week and follow the days, times and actions.',
      explanation: [
        {
          heading: 'Luca’s routine',
          body: 'Read the passage once for the overall routine, then return to the details.',
          examples: [
            {
              text: 'Mi chiamo Luca. Il lunedì lavoro la mattina. Alle sette prendo un caffè e alle sette e mezza lavoro. Il mercoledì studio a casa. La sera parlo italiano. Nel tempo libero ascolto musica e leggo un libro. Domenica non lavoro.',
              en: 'My name is Luca. On Mondays I work in the morning. At seven I have a coffee and at half past seven I work. On Wednesdays I study at home. In the evening I speak Italian. In my free time I listen to music and read a book. On Sunday I do not work.',
            },
          ],
        },
        {
          heading: 'Follow the time markers',
          body: 'Il lunedì and il mercoledì describe repeated days; alle sette and alle sette e mezza say when Luca does something. La sera gives the part of the day. Domenica without the article refers here to Sunday.',
          examples: [
            { text: 'Il mercoledì studio a casa.', en: 'On Wednesdays I study at home.' },
            { text: 'Alle sette prendo un caffè.', en: 'At seven I have a coffee.' },
          ],
        },
        {
          heading: 'Follow the verb endings',
          body: 'Lavoro, prendo, studio and parlo are first-person singular forms: Luca is talking about himself without repeating io. Non before lavoro tells us that he does not work on Sunday.',
          examples: [
            { text: 'La sera parlo italiano.', en: 'In the evening I speak Italian.' },
            { text: 'Domenica non lavoro.', en: 'On Sunday I do not work.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-3-reading-monday',
          type: 'choice',
          prompt: 'What does Luca do on Monday mornings?',
          options: ['He works.', 'He studies at home.', 'He sleeps.', 'He does not work.'],
          answer: 'He works.',
          explanation: 'Il lunedì lavoro la mattina means “On Mondays I work in the morning.”',
        },
        {
          id: 'it-unit-3-reading-coffee',
          type: 'choice',
          prompt: 'When does Luca have a coffee?',
          options: ['At seven.', 'At half past seven.', 'At one.', 'In the evening.'],
          answer: 'At seven.',
          explanation: 'Alle sette prendo un caffè means “At seven I have a coffee.”',
        },
        {
          id: 'it-unit-3-reading-wednesday',
          type: 'choice',
          prompt: 'Where does Luca study on Wednesdays?',
          options: ['At home.', 'At work.', 'In a café.', 'The passage does not say.'],
          answer: 'At home.',
          explanation: 'Studio a casa means “I study at home.”',
        },
        {
          id: 'it-unit-3-reading-evening',
          type: 'boolean',
          prompt: 'Luca says he speaks Italian in the evening.',
          answer: true,
          explanation: 'La sera parlo italiano means “In the evening I speak Italian.”',
        },
        {
          id: 'it-unit-3-reading-sunday',
          type: 'boolean',
          prompt: 'Luca works on Sunday.',
          answer: false,
          explanation: 'Domenica non lavoro says he does not work on Sunday.',
        },
        {
          id: 'it-unit-3-reading-free-time',
          type: 'choice',
          prompt: 'What does Luca do in his free time?',
          options: [
            'He listens to music and reads a book.',
            'He works and studies.',
            'He has a coffee and works.',
            'He sleeps and eats.',
          ],
          answer: 'He listens to music and reads a book.',
          explanation: 'Ascolto musica e leggo un libro means “I listen to music and read a book.”',
        },
      ],
    },
    {
      id: 'it-unit-3-routines-listening',
      title: 'Listen to a routine',
      skill: 'Listening',
      duration: 14,
      intro:
        'Listen to Anna and Marco discussing a Tuesday. Replay or use the transcript as needed.',
      explanation: [
        {
          heading: 'Listen for the day',
          body: 'Martedì is Tuesday. Anna asks Marco whether he works on Tuesday; he answers sì, “yes.” A questioning rise can distinguish a yes/no question from a statement.',
          examples: [
            { text: 'Lavori martedì?', en: 'Do you work on Tuesday?' },
            { text: 'Sì, lavoro.', en: 'Yes, I work.' },
          ],
        },
        {
          heading: 'Listen for times',
          body: 'Che ore sono? asks the time. Sono le sette means “It is seven”; alle sette e mezza means “at half past seven.” Listen for e mezza after the hour.',
          examples: [
            { text: 'Che ore sono?', en: 'What time is it?' },
            { text: 'Sono le sette.', en: 'It is seven o’clock.' },
            { text: 'alle sette e mezza', en: 'at half past seven' },
          ],
        },
        {
          heading: 'Who does what?',
          body: 'Lavori asks about tu, while lavoro, prendo, studio and ascolto refer to the speaker. Non before studio makes it negative; a casa means “at home.” Nel tempo libero means “in my free time” here.',
          examples: [
            { text: 'Prendo un caffè.', en: 'I have a coffee.' },
            { text: 'Non studio a casa.', en: 'I do not study at home.' },
            { text: 'Nel tempo libero ascolto musica.', en: 'In my free time I listen to music.' },
          ],
        },
      ],
      audio: {
        text: 'Anna: Che ore sono? Marco: Sono le sette. Anna: Lavori martedì? Marco: Sì, lavoro. Alle sette e mezza prendo un caffè. La sera non studio a casa. Nel tempo libero ascolto musica.',
        translation:
          'Anna: What time is it? Marco: It is seven. Anna: Do you work on Tuesday? Marco: Yes, I work. At half past seven I have a coffee. In the evening I do not study at home. In my free time I listen to music.',
      },
      exercises: [
        {
          id: 'it-unit-3-listening-time',
          type: 'choice',
          prompt: 'What time is it when Anna asks?',
          options: ['Seven.', 'Half past seven.', 'One.', 'Half past one.'],
          answer: 'Seven.',
          explanation: 'Marco answers Sono le sette: “It is seven.”',
        },
        {
          id: 'it-unit-3-listening-day',
          type: 'choice',
          prompt: 'Which day does Anna ask about?',
          options: ['Tuesday', 'Monday', 'Wednesday', 'Sunday'],
          answer: 'Tuesday',
          explanation: 'Martedì means Tuesday.',
        },
        {
          id: 'it-unit-3-listening-work',
          type: 'boolean',
          prompt: 'Marco says he works on Tuesday.',
          answer: true,
          explanation: 'He answers Sì, lavoro: “Yes, I work.”',
        },
        {
          id: 'it-unit-3-listening-coffee',
          type: 'choice',
          prompt: 'When does Marco have a coffee?',
          options: ['At half past seven.', 'At seven.', 'At half past one.', 'At one.'],
          answer: 'At half past seven.',
          explanation:
            'Alle sette e mezza prendo un caffè means “At half past seven I have a coffee.”',
        },
        {
          id: 'it-unit-3-listening-study',
          type: 'boolean',
          prompt: 'Marco says he studies at home in the evening.',
          answer: false,
          explanation: 'La sera non studio a casa means “In the evening I do not study at home.”',
        },
        {
          id: 'it-unit-3-listening-free-time',
          type: 'choice',
          prompt: 'What does Marco do in his free time?',
          options: [
            'He listens to music.',
            'He reads a book.',
            'He studies at home.',
            'He has a coffee at seven.',
          ],
          answer: 'He listens to music.',
          explanation: 'Nel tempo libero ascolto musica means “In my free time I listen to music.”',
        },
      ],
    },
    {
      id: 'it-unit-3-routine-speaking',
      title: 'Talk about your routine',
      skill: 'Speaking',
      duration: 12,
      intro:
        'Speak aloud at your own pace. These activities are self-reported, not automatically marked.',
      explanation: [
        {
          heading: 'Start with a day and an action',
          body: 'Choose a day and say what you do. Use an io form without io if you like. Use il before a day to describe a repeated weekly habit.',
          examples: [
            { text: 'Il lunedì lavoro.', en: 'On Mondays I work.' },
            { text: 'Il mercoledì studio a casa.', en: 'On Wednesdays I study at home.' },
            { text: 'Nel tempo libero studio italiano.', en: 'In my free time I study Italian.' },
          ],
        },
        {
          heading: 'Add a time',
          body: 'Say the clock time with sono le, or è l’una for one. When you say when you do something, use alle or all’una.',
          examples: [
            { text: 'Sono le sette e mezza.', en: 'It is half past seven.' },
            { text: 'Mangio all’una.', en: 'I eat at one.' },
            { text: 'Prendo un caffè alle sette.', en: 'I have a coffee at seven.' },
          ],
        },
        {
          heading: 'Ask, answer and negate',
          body: 'Ask a partner or imagine one: say the tu form with a questioning rise. Reply with sì or no and an io form. Put non immediately before a verb for a negative.',
          examples: [
            { text: 'Lavori domenica?', en: 'Do you work on Sunday?' },
            { text: 'No, non lavoro domenica.', en: 'No, I do not work on Sunday.' },
            { text: 'Parli italiano?', en: 'Do you speak Italian?' },
            { text: 'Sì, parlo italiano.', en: 'Yes, I speak Italian.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-3-speaking-days',
          type: 'continue',
          prompt: 'Say the seven days in order, then say one day when you work or study.',
        },
        {
          id: 'it-unit-3-speaking-times',
          type: 'continue',
          prompt: 'Say the times one o’clock, half past one and half past seven in Italian.',
        },
        {
          id: 'it-unit-3-speaking-routine',
          type: 'continue',
          prompt: 'Say two sentences about your routine. Include a day and a time.',
        },
        {
          id: 'it-unit-3-speaking-question',
          type: 'continue',
          prompt:
            'Ask “Lavori domenica?” with a questioning rise, then answer for yourself with sì or no.',
        },
        {
          id: 'it-unit-3-speaking-paradigms',
          type: 'continue',
          prompt:
            'Say the six forms of parlare, prendere or dormire aloud. Use the vocabulary lesson to check.',
        },
        {
          id: 'it-unit-3-speaking-free-time',
          type: 'continue',
          prompt:
            'Say what you study or do in your free time. Use “Nel tempo libero…” and a phrase from the vocabulary lesson.',
        },
      ],
    },
    {
      id: 'it-unit-3-routine-writing',
      title: 'Write about your week',
      skill: 'Writing',
      duration: 12,
      intro:
        'Write on paper or in your own notes. Continue when you have checked your work yourself.',
      explanation: [
        {
          heading: 'Build a short statement',
          body: 'Start with a day or part of the day and add an action. The io verb ending often makes the pronoun unnecessary.',
          examples: [
            { text: 'Il venerdì studio.', en: 'On Fridays I study.' },
            { text: 'La mattina lavoro.', en: 'In the morning I work.' },
            { text: 'Nel tempo libero leggo un libro.', en: 'In my free time I read a book.' },
          ],
        },
        {
          heading: 'Write the time of an action',
          body: 'Use alle with an hour such as sette, but all’una with one. Add e mezza for half past. The accents in caffè, lunedì and martedì are part of the spelling.',
          examples: [
            {
              text: 'Alle sette e mezza prendo un caffè.',
              en: 'At half past seven I have a coffee.',
            },
            { text: 'All’una mangio.', en: 'At one I eat.' },
          ],
        },
        {
          heading: 'Check negatives and questions',
          body: 'Write non before the verb, not after it. Use a question mark for a question. Check that the verb ending matches the person: parlo for io, parli for tu and parliamo for noi.',
          examples: [
            { text: 'Non lavoro domenica.', en: 'I do not work on Sunday.' },
            { text: 'Parli italiano?', en: 'Do you speak Italian?' },
            { text: 'Noi parliamo italiano.', en: 'We speak Italian.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-3-writing-days',
          type: 'continue',
          prompt:
            'Write two sentences about things you do on different days. Check the day spellings.',
        },
        {
          id: 'it-unit-3-writing-times',
          type: 'continue',
          prompt:
            'Write one action at one o’clock and another at a half hour. Check all’una and alle.',
        },
        {
          id: 'it-unit-3-writing-negative',
          type: 'continue',
          prompt:
            'Write a true or imaginary negative sentence about Sunday, placing non before the verb.',
        },
        {
          id: 'it-unit-3-writing-question',
          type: 'continue',
          prompt:
            'Write a yes/no question using a tu verb form, then write an answer using an io form.',
        },
        {
          id: 'it-unit-3-writing-week',
          type: 'continue',
          prompt:
            'Write three connected sentences about a real or imagined week. Include a day, a time, a negative and a free-time activity.',
        },
      ],
    },
  ],
  summary: {
    title: 'Your everyday routine toolkit',
    points: [
      'The week runs lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica. Il lunedì means “on Mondays.”',
      'Ask Che ore sono? Say È l’una or Sono le sette e mezza; for an action, use all’una or alle sette e mezza.',
      'La mattina is “in the morning,” la sera is “in the evening,” and a casa is “at home.” Prendere un caffè means “to have a coffee.”',
      'Nel tempo libero means “in my free time”: ascolto musica (I listen to music), leggo un libro (I read a book), or studio italiano (I study Italian). Leggo is an irregular form.',
      'Parlare: parlo, parli, parla, parliamo, parlate, parlano. Prendere: prendo, prendi, prende, prendiamo, prendete, prendono.',
      'Dormire: dormo, dormi, dorme, dormiamo, dormite, dormono. Other -ire verbs can have different patterns.',
      'Put non before the verb for a negative. A yes/no question can use statement word order, with a questioning rise and a question mark.',
    ],
  },
  exam: {
    id: 'it-unit-3-exam',
    title: 'Everyday routines check-in',
    exercises: [
      {
        id: 'it-unit-3-exam-days',
        type: 'choice',
        prompt: 'Which phrase means “on Mondays,” as a weekly habit?',
        options: ['il lunedì', 'il martedì', 'la sera', 'a casa'],
        answer: 'il lunedì',
        explanation: 'Il lunedì describes something that happens on Mondays.',
      },
      {
        id: 'it-unit-3-exam-time',
        type: 'choice',
        prompt: 'What does “Sono le sette e mezza” mean?',
        options: ['It is half past seven.', 'It is seven.', 'It is half past one.', 'It is one.'],
        answer: 'It is half past seven.',
        explanation: 'Sette is seven and e mezza adds a half hour.',
      },
      {
        id: 'it-unit-3-exam-at-one',
        type: 'choice',
        prompt: 'Complete “Mangio ___” to say “I eat at one.”',
        options: ['all’una', 'alle una', 'sono le una', 'la sera e mezza'],
        answer: 'all’una',
        explanation: 'Use all’una for “at one.”',
      },
      {
        id: 'it-unit-3-exam-parlare',
        type: 'text',
        prompt: 'Complete “loro ___ italiano” with the present form of parlare.',
        answer: ['parlano'],
        explanation: 'Parlano is the loro form of parlare.',
      },
      {
        id: 'it-unit-3-exam-prendere',
        type: 'choice',
        prompt: 'Complete “noi ___ un caffè” with the present form of prendere.',
        options: ['prendiamo', 'prendono', 'prendete', 'prendo'],
        answer: 'prendiamo',
        explanation: 'Prendiamo is the noi form of prendere.',
      },
      {
        id: 'it-unit-3-exam-dormire',
        type: 'choice',
        prompt: 'Which means “she sleeps”?',
        options: ['Lei dorme.', 'Lei dormi.', 'Lei dormono.', 'Lei dormiamo.'],
        answer: 'Lei dorme.',
        explanation: 'Dorme is the lui/lei form of dormire.',
      },
      {
        id: 'it-unit-3-exam-ire',
        type: 'boolean',
        prompt:
          'All Italian -ire verbs must follow exactly the same present-tense pattern as dormire.',
        answer: false,
        explanation: 'Dormire is one -ire pattern; other -ire verbs can follow different patterns.',
      },
      {
        id: 'it-unit-3-exam-negative',
        type: 'choice',
        prompt: 'How do you say “I do not work on Sunday”?',
        options: [
          'Non lavoro domenica.',
          'Lavoro non domenica.',
          'Non lavori domenica.',
          'Lavoro domenica.',
        ],
        answer: 'Non lavoro domenica.',
        explanation: 'Put non before lavoro, the io form of lavorare.',
      },
      {
        id: 'it-unit-3-exam-question',
        type: 'boolean',
        prompt:
          '“Parli italiano?” can be a yes/no question without changing the statement word order.',
        answer: true,
        explanation:
          'A questioning rise in speech and a question mark in writing signal the question.',
      },
      {
        id: 'it-unit-3-exam-free-time',
        type: 'choice',
        prompt: 'What does “Nel tempo libero leggo un libro” mean?',
        options: [
          'In my free time I read a book.',
          'In my free time I listen to music.',
          'On Monday I study Italian.',
          'In the evening I have a coffee.',
        ],
        answer: 'In my free time I read a book.',
        explanation:
          'Nel tempo libero means “in my free time,” and leggo un libro means “I read a book.”',
      },
    ],
  },
};
