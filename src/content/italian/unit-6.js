export const italianUnit6 = {
  id: 'it-unit-6',
  title: 'Plans and the calendar',
  subtitle: 'Dates, weather and simple invitations',
  overview:
    'Use numbers up to 100, months and simple weather expressions to make an appointment and exchange a short invitation.',
  lessons: [
    {
      id: 'it-unit-6-calendar-vocabulary',
      title: 'Numbers, dates and weather',
      skill: 'Vocabulary',
      duration: 16,
      intro:
        'Build a calendar toolkit for choosing a date, describing the weather and suggesting a meeting.',
      explanation: [
        {
          heading: 'Numbers from 21 to 100',
          body: 'The tens are venti (20), trenta (30), quaranta (40), cinquanta (50), sessanta (60), settanta (70), ottanta (80), novanta (90) and cento (100). Join a ten and a unit in one word. Before uno and otto, drop the final vowel of the ten: ventuno, ventotto, trentuno and trentotto. Compound numbers ending in tre have an accent: ventitré, trentatré; tre alone has no accent.',
          examples: [
            { text: 'ventuno, ventidue, ventitré', en: '21, 22, 23' },
            { text: 'ventotto, trentuno, trentotto', en: '28, 31, 38' },
            { text: 'quarantadue, novantanove, cento', en: '42, 99, 100' },
          ],
        },
        {
          heading: 'The months',
          body: 'Italian month names normally begin with a lowercase letter. The months in order are gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre and dicembre.',
          examples: [
            { text: 'gennaio, febbraio, marzo', en: 'January, February, March' },
            { text: 'aprile, maggio, giugno', en: 'April, May, June' },
            { text: 'luglio, agosto, settembre', en: 'July, August, September' },
            { text: 'ottobre, novembre, dicembre', en: 'October, November, December' },
          ],
        },
        {
          heading: 'Give a date',
          body: 'Ask Che giorno è oggi? for today’s date. Use È il followed by the number and month; the first of a month is il primo. To say an appointment is on a date, use il with the date. Days and months are normally lowercase.',
          examples: [
            { text: 'Oggi è il primo marzo.', en: 'Today is March 1.' },
            { text: 'È il ventitré marzo.', en: 'It is March 23.' },
            {
              text: 'L’appuntamento è martedì 23 marzo alle 15.',
              en: 'The appointment is Tuesday, March 23 at 3 p.m.',
            },
          ],
        },
        {
          heading: 'Seasons and weather',
          body: 'The seasons are la primavera (spring), l’estate (summer), l’autunno (autumn/fall) and l’inverno (winter). Ask Che tempo fa? to ask about the weather. Fa caldo and fa freddo describe the temperature; c’è il sole and piove describe sun and rain.',
          examples: [
            { text: 'In estate fa caldo.', en: 'In summer it is hot.' },
            { text: 'In inverno fa freddo.', en: 'In winter it is cold.' },
            { text: 'Oggi c’è il sole.', en: 'Today it is sunny.' },
            { text: 'Oggi piove.', en: 'It is raining today.' },
          ],
        },
        {
          heading: 'Invite and respond',
          body: 'Use Andiamo…? to suggest going somewhere together. Sì, volentieri means “Yes, gladly”; Mi dispiace, non posso means “Sorry, I can’t.” Offer another time with E alle…? Va bene means “That works.” Ci vediamo means “See you.”',
          examples: [
            { text: 'Andiamo al parco alle sedici?', en: 'Shall we go to the park at four?' },
            {
              text: 'Mi dispiace, non posso. E alle diciassette?',
              en: 'Sorry, I can’t. How about five?',
            },
            { text: 'Sì, volentieri. Ci vediamo!', en: 'Yes, gladly. See you!' },
            { text: 'Va bene.', en: 'That works.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-6-vocab-21',
          type: 'choice',
          prompt: 'Which is the correct spelling of 21?',
          options: ['ventuno', 'ventiuno', 'ventotto', 'ventidue'],
          answer: 'ventuno',
          explanation: 'Drop the final i of venti before uno: ventuno.',
        },
        {
          id: 'it-unit-6-vocab-28',
          type: 'choice',
          prompt: 'Which is the correct spelling of 28?',
          options: ['ventotto', 'ventiotto', 'ventuno', 'ventitré'],
          answer: 'ventotto',
          explanation: 'Drop the final i of venti before otto: ventotto.',
        },
        {
          id: 'it-unit-6-vocab-23',
          type: 'choice',
          prompt: 'How do you write 23, including its accent?',
          options: ['ventitré', 'ventitre', 'ventitrè', 'ventidue'],
          answer: 'ventitré',
          explanation: 'A compound number ending in tre has an acute accent: ventitré.',
        },
        {
          id: 'it-unit-6-vocab-month',
          type: 'choice',
          prompt: 'Which month comes after giugno?',
          options: ['luglio', 'maggio', 'agosto', 'gennaio'],
          answer: 'luglio',
          explanation: 'Giugno is June; luglio is July.',
        },
        {
          id: 'it-unit-6-vocab-date',
          type: 'choice',
          prompt: 'What does “il primo marzo” mean?',
          options: ['March 1', 'March 3', 'May 1', 'March 21'],
          answer: 'March 1',
          explanation: 'Il primo is used for the first day of a month; marzo is March.',
        },
        {
          id: 'it-unit-6-vocab-weather',
          type: 'boolean',
          prompt: '“Oggi piove” means that it is sunny today.',
          answer: false,
          explanation:
            'Oggi piove means “It is raining today.” Oggi c’è il sole means “It is sunny today.”',
        },
      ],
    },
    {
      id: 'it-unit-6-calendar-reading',
      title: 'Find a time on the calendar',
      skill: 'Reading',
      duration: 15,
      intro:
        'Read a calendar and a short exchange between two friends. Notice the first suggestion and the agreed plan.',
      explanation: [
        {
          heading: 'Check the calendar',
          body: 'In this example the year is 2027. On the calendar martedì 23 marzo is Tuesday, March 23, and mercoledì 24 marzo is Wednesday, March 24. Alle 15 means at 3 p.m.; alle 16 means at 4 p.m.',
          examples: [
            {
              text: 'Martedì 23 marzo, ore 15: appuntamento.',
              en: 'Tuesday, March 23, 3 p.m.: appointment.',
            },
            {
              text: 'Mercoledì 24 marzo, ore 16: libero.',
              en: 'Wednesday, March 24, 4 p.m.: free.',
            },
          ],
        },
        {
          heading: 'Read the exchange',
          body: 'Anna suggests a café. Marco declines the first invitation politely because he has an appointment, then suggests a different day. Anna accepts the new plan.',
          examples: [
            {
              text: 'Anna: Andiamo al bar martedì 23 marzo alle 15? Marco: Mi dispiace, non posso: ho un appuntamento. E mercoledì 24 marzo alle 16? Anna: Sì, volentieri! Ci vediamo al bar alle 16.',
              en: 'Anna: Shall we go to the café on Tuesday, March 23 at 3? Marco: Sorry, I can’t: I have an appointment. How about Wednesday, March 24 at 4? Anna: Yes, gladly! See you at the café at 4.',
            },
          ],
        },
        {
          heading: 'Find the response',
          body: 'Mi dispiace, non posso is a polite refusal, not an acceptance. E mercoledì…? proposes an alternative. Sì, volentieri accepts it; the final Ci vediamo confirms where and when.',
          examples: [
            { text: 'Ho un appuntamento.', en: 'I have an appointment.' },
            { text: 'E mercoledì?', en: 'How about Wednesday?' },
            { text: 'Sì, volentieri!', en: 'Yes, gladly!' },
          ],
        },
        {
          heading: 'Read a short message',
          body: 'A message can confirm the date, time and place in a few words. A presto means “See you soon.”',
          examples: [
            {
              text: 'Ciao Marco! Mercoledì 24 marzo alle 16 al bar. A presto, Anna',
              en: 'Hi Marco! Wednesday, March 24 at 4 at the café. See you soon, Anna',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-6-reading-first-day',
          type: 'choice',
          prompt: 'When does Anna first suggest going to the café?',
          options: [
            'Tuesday, March 23 at 3',
            'Wednesday, March 24 at 4',
            'Tuesday, March 23 at 4',
            'Wednesday, March 24 at 3',
          ],
          answer: 'Tuesday, March 23 at 3',
          explanation: 'Anna suggests martedì 23 marzo alle 15.',
        },
        {
          id: 'it-unit-6-reading-refusal',
          type: 'choice',
          prompt: 'What is Marco’s response to the first invitation?',
          options: [
            'He politely declines because he has an appointment.',
            'He gladly accepts Tuesday.',
            'He suggests meeting at the park.',
            'He says it is raining.',
          ],
          answer: 'He politely declines because he has an appointment.',
          explanation:
            'Mi dispiace, non posso is a polite refusal; ho un appuntamento gives his reason.',
        },
        {
          id: 'it-unit-6-reading-alternative',
          type: 'choice',
          prompt: 'What alternative does Marco suggest?',
          options: [
            'Wednesday, March 24 at 4',
            'Wednesday, March 24 at 3',
            'Tuesday, March 23 at 4',
            'Monday, March 22 at 4',
          ],
          answer: 'Wednesday, March 24 at 4',
          explanation: 'He asks E mercoledì 24 marzo alle 16?',
        },
        {
          id: 'it-unit-6-reading-accept',
          type: 'boolean',
          prompt: 'Anna accepts Marco’s alternative.',
          answer: true,
          explanation: 'Sì, volentieri accepts the new suggestion.',
        },
        {
          id: 'it-unit-6-reading-place',
          type: 'choice',
          prompt: 'Where will Anna and Marco meet?',
          options: ['At the café', 'At the park', 'At the station', 'At school'],
          answer: 'At the café',
          explanation: 'Anna confirms Ci vediamo al bar: they will meet at the café.',
        },
        {
          id: 'it-unit-6-reading-message',
          type: 'choice',
          prompt: 'What does Anna’s message confirm?',
          options: [
            'Wednesday at 4 at the café',
            'Tuesday at 3 at the café',
            'Wednesday at 4 at the park',
            'Tuesday at 4 at the café',
          ],
          answer: 'Wednesday at 4 at the café',
          explanation: 'The message says mercoledì 24 marzo alle 16 al bar.',
        },
      ],
    },
    {
      id: 'it-unit-6-plans-listening',
      title: 'Listen to an invitation',
      skill: 'Listening',
      duration: 14,
      intro:
        'Listen for the weather and the two suggested times. Replay the audio or use the transcript if needed.',
      explanation: [
        {
          heading: 'Set the scene',
          body: 'The speakers say that today is Saturday, May 8. They ask about today’s weather: Che tempo fa? means “What is the weather like?” C’è il sole means “It is sunny.”',
          examples: [
            { text: 'Oggi è sabato 8 maggio.', en: 'Today is Saturday, May 8.' },
            { text: 'Che tempo fa? C’è il sole.', en: 'What is the weather like? It is sunny.' },
          ],
        },
        {
          heading: 'Listen for times and place',
          body: 'Alle sedici means at 4 p.m. and alle diciassette means at 5 p.m. Al parco means “at/to the park”; listen for which time they finally choose.',
          examples: [
            { text: 'alle sedici', en: 'at 4 p.m.' },
            { text: 'alle diciassette', en: 'at 5 p.m.' },
            { text: 'al parco', en: 'at/to the park' },
          ],
        },
        {
          heading: 'Follow the answer',
          body: 'Mi dispiace, alle sedici non posso declines the first time politely. E alle diciassette? offers another time, and Sì, va bene accepts it. Ci vediamo confirms the plan.',
          examples: [
            { text: 'Mi dispiace, alle sedici non posso.', en: 'Sorry, I can’t at four.' },
            { text: 'E alle diciassette?', en: 'How about five?' },
            { text: 'Sì, va bene.', en: 'Yes, that works.' },
          ],
        },
      ],
      audio: {
        text: 'Ciao, Luca! Oggi è sabato otto maggio. Che tempo fa? C’è il sole. Andiamo al parco oggi alle sedici? Mi dispiace, alle sedici non posso. E alle diciassette? Sì, va bene. Ci vediamo al parco alle diciassette.',
        translation:
          'Hi, Luca! Today is Saturday, May 8. What is the weather like? It is sunny. Shall we go to the park today at four? Sorry, I can’t at four. How about five? Yes, that works. See you at the park at five.',
      },
      exercises: [
        {
          id: 'it-unit-6-listening-date',
          type: 'choice',
          prompt: 'What date do you hear?',
          options: ['Saturday, May 8', 'Saturday, March 8', 'Sunday, May 8', 'Saturday, May 18'],
          answer: 'Saturday, May 8',
          explanation: 'The recording says sabato otto maggio.',
        },
        {
          id: 'it-unit-6-listening-weather',
          type: 'choice',
          prompt: 'What is today’s weather?',
          options: ['Sunny', 'Rainy', 'Snowy', 'Windy'],
          answer: 'Sunny',
          explanation: 'C’è il sole means “It is sunny.”',
        },
        {
          id: 'it-unit-6-listening-first-time',
          type: 'choice',
          prompt: 'What time is suggested first?',
          options: ['4 p.m.', '5 p.m.', '8 a.m.', '6 p.m.'],
          answer: '4 p.m.',
          explanation: 'The first invitation says alle sedici, at 4 p.m.',
        },
        {
          id: 'it-unit-6-listening-decline',
          type: 'boolean',
          prompt: 'The first proposed time is politely declined.',
          answer: true,
          explanation: 'Mi dispiace, alle sedici non posso means “Sorry, I can’t at four.”',
        },
        {
          id: 'it-unit-6-listening-plan',
          type: 'choice',
          prompt: 'What plan do the speakers agree on?',
          options: [
            'The park at 5 p.m.',
            'The park at 4 p.m.',
            'The café at 5 p.m.',
            'The café at 4 p.m.',
          ],
          answer: 'The park at 5 p.m.',
          explanation: 'The final sentence confirms al parco alle diciassette: at the park at 5.',
        },
      ],
    },
    {
      id: 'it-unit-6-plans-speaking',
      title: 'Make a plan aloud',
      skill: 'Speaking',
      duration: 12,
      intro:
        'Speak aloud on your own or with a partner. Continue records your own report of practice, not a pronunciation score.',
      explanation: [
        {
          heading: 'Say the date',
          body: 'Ask Che giorno è oggi? and answer È il… with a number and month. Use il primo for the first. Say the numbers as whole words.',
          examples: [
            {
              text: 'Che giorno è oggi? È il ventitré marzo.',
              en: 'What is today’s date? It is March 23.',
            },
            { text: 'È il primo maggio.', en: 'It is May 1.' },
          ],
        },
        {
          heading: 'Ask about the weather',
          body: 'Ask Che tempo fa? and answer with a phrase that fits. In inverno means “in winter”; in estate means “in summer.”',
          examples: [
            { text: 'Che tempo fa? Piove.', en: 'What is the weather like? It is raining.' },
            { text: 'In inverno fa freddo.', en: 'In winter it is cold.' },
            { text: 'in estate', en: 'in summer' },
          ],
        },
        {
          heading: 'Invite, decline and suggest',
          body: 'Suggest a place and time with Andiamo…? To decline politely, say Mi dispiace, non posso. Add E alle…? to offer another time.',
          examples: [
            { text: 'Andiamo al bar alle 15?', en: 'Shall we go to the café at 3?' },
            { text: 'Mi dispiace, non posso. E alle 16?', en: 'Sorry, I can’t. How about 4?' },
          ],
        },
        {
          heading: 'Accept and confirm',
          body: 'Accept with Sì, volentieri or Sì, va bene. Repeat the time and place with Ci vediamo so both people know the plan.',
          examples: [
            {
              text: 'Sì, volentieri. Ci vediamo al bar alle 16.',
              en: 'Yes, gladly. See you at the café at 4.',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-6-speaking-numbers',
          type: 'continue',
          prompt:
            'Say 21, 23, 28, 31 and 100 in Italian. Notice the shortened tens and the stress in ventitré.',
        },
        {
          id: 'it-unit-6-speaking-date',
          type: 'continue',
          prompt: 'Ask today’s date and answer aloud. Then say the first of a different month.',
        },
        {
          id: 'it-unit-6-speaking-weather',
          type: 'continue',
          prompt:
            'Ask about the weather and answer with a phrase from the lesson. Name a season too.',
        },
        {
          id: 'it-unit-6-speaking-invitation',
          type: 'continue',
          prompt:
            'Invite someone to the café at 3. Play both parts: politely decline, suggest 4, accept and confirm the place and time.',
        },
      ],
    },
    {
      id: 'it-unit-6-message-writing',
      title: 'Write a short invitation',
      skill: 'Writing',
      duration: 12,
      intro:
        'Draft a short message on paper or in your own notes. Continue is self-reported; your writing is not automatically checked.',
      explanation: [
        {
          heading: 'Put the details in order',
          body: 'Name a day and date, a time with alle, and a place. Check the weekday against a calendar when you use a real date.',
          examples: [
            {
              text: 'Mercoledì 24 marzo alle 16 al bar.',
              en: 'Wednesday, March 24 at 4 at the café.',
            },
          ],
        },
        {
          heading: 'Write an invitation',
          body: 'Start with Ciao and a name, then use Andiamo…? for a simple invitation. A presto is a friendly sign-off.',
          examples: [
            {
              text: 'Ciao Marco! Andiamo al bar mercoledì alle 16? A presto, Anna',
              en: 'Hi Marco! Shall we go to the café on Wednesday at 4? See you soon, Anna',
            },
          ],
        },
        {
          heading: 'Accept or decline politely',
          body: 'A short reply can accept with Sì, volentieri, or decline with Mi dispiace, non posso. If useful, offer another time with E alle…?',
          examples: [
            { text: 'Sì, volentieri! Ci vediamo alle 16.', en: 'Yes, gladly! See you at 4.' },
            { text: 'Mi dispiace, non posso. E alle 17?', en: 'Sorry, I can’t. How about 5?' },
          ],
        },
        {
          heading: 'Add a weather note',
          body: 'Describe today’s weather with Oggi c’è il sole or Oggi piove. Check spelling: ventuno and ventotto omit the i of venti; ventitré needs its accent.',
          examples: [
            {
              text: 'Oggi c’è il sole. Andiamo al parco?',
              en: 'It is sunny today. Shall we go to the park?',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-6-writing-dates',
          type: 'continue',
          prompt:
            'Write March 1, March 21, March 23 and March 28 in Italian words. Check primo, ventuno, ventitré and ventotto.',
        },
        {
          id: 'it-unit-6-writing-invitation',
          type: 'continue',
          prompt:
            'Write a short invitation with a greeting, a day and date, a time, a place and a sign-off. Check the weekday on a calendar.',
        },
        {
          id: 'it-unit-6-writing-replies',
          type: 'continue',
          prompt:
            'Write two replies to your invitation: one accepting gladly, the other politely declining and suggesting another time.',
        },
        {
          id: 'it-unit-6-writing-confirm',
          type: 'continue',
          prompt:
            'Write a confirmation with Ci vediamo, the place and the agreed time. Add a sentence about today’s weather.',
        },
      ],
    },
  ],
  summary: {
    title: 'Your calendar and plans toolkit',
    points: [
      'The tens are venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta and cento. Drop the final vowel before uno or otto: ventuno, ventotto, trentuno.',
      'Compound numbers ending in tre take an accent: ventitré; tre by itself does not.',
      'The months are gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre and dicembre.',
      'Use il primo for the first of a month and a number for other dates: il primo marzo, il ventitré marzo. Add a time with alle, as in alle 16.',
      'The seasons are primavera, estate, autunno and inverno. Ask Che tempo fa? and answer c’è il sole, piove, fa caldo or fa freddo.',
      'Invite with Andiamo…? Accept with Sì, volentieri; decline politely with Mi dispiace, non posso. Suggest another time with E alle…? and confirm with Ci vediamo.',
    ],
  },
  exam: {
    id: 'it-unit-6-exam',
    title: 'Calendar and plans check-in',
    exercises: [
      {
        id: 'it-unit-6-exam-21',
        type: 'choice',
        prompt: 'Which spelling means 21?',
        options: ['ventuno', 'ventiuno', 'ventotto', 'ventidue'],
        answer: 'ventuno',
        explanation: 'Venti loses its final i before uno: ventuno.',
      },
      {
        id: 'it-unit-6-exam-28',
        type: 'choice',
        prompt: 'Which spelling means 28?',
        options: ['ventotto', 'ventiotto', 'ventuno', 'ventitré'],
        answer: 'ventotto',
        explanation: 'Venti loses its final i before otto: ventotto.',
      },
      {
        id: 'it-unit-6-exam-23',
        type: 'choice',
        prompt: 'Which is the correct spelling of 23?',
        options: ['ventitré', 'ventitre', 'ventitrè', 'ventidue'],
        answer: 'ventitré',
        explanation: 'Compound numbers ending in tre have an acute accent: ventitré.',
      },
      {
        id: 'it-unit-6-exam-hundred',
        type: 'choice',
        prompt: 'What number is cento?',
        options: ['100', '90', '60', '50'],
        answer: '100',
        explanation: 'Cento means 100; novanta means 90.',
      },
      {
        id: 'it-unit-6-exam-first',
        type: 'choice',
        prompt: 'What does “il primo maggio” mean?',
        options: ['May 1', 'March 1', 'May 3', 'May 21'],
        answer: 'May 1',
        explanation: 'Il primo is the first of the month, and maggio is May.',
      },
      {
        id: 'it-unit-6-exam-month',
        type: 'choice',
        prompt: 'Which month follows agosto?',
        options: ['settembre', 'luglio', 'ottobre', 'aprile'],
        answer: 'settembre',
        explanation: 'Agosto is August; settembre is September.',
      },
      {
        id: 'it-unit-6-exam-weather',
        type: 'boolean',
        prompt: '“Fa freddo” means “It is cold.”',
        answer: true,
        explanation: 'Fa freddo describes cold weather; fa caldo means it is hot.',
      },
      {
        id: 'it-unit-6-exam-season',
        type: 'choice',
        prompt: 'Which word means “spring”?',
        options: ['primavera', 'estate', 'autunno', 'inverno'],
        answer: 'primavera',
        explanation:
          'Primavera is spring; estate, autunno and inverno are summer, autumn and winter.',
      },
      {
        id: 'it-unit-6-exam-decline',
        type: 'choice',
        prompt: 'Which reply politely declines an invitation?',
        options: ['Mi dispiace, non posso.', 'Sì, volentieri!', 'Sì, va bene.', 'Ci vediamo!'],
        answer: 'Mi dispiace, non posso.',
        explanation: 'Mi dispiace, non posso means “Sorry, I can’t.”',
      },
      {
        id: 'it-unit-6-exam-accept',
        type: 'choice',
        prompt: 'A friend suggests “E alle diciassette?” Which reply accepts the new time?',
        options: ['Sì, volentieri!', 'Mi dispiace, non posso.', 'Oggi piove.', 'Che tempo fa?'],
        answer: 'Sì, volentieri!',
        explanation: 'Sì, volentieri means “Yes, gladly!” and accepts the proposed time.',
      },
      {
        id: 'it-unit-6-exam-confirm',
        type: 'choice',
        prompt: 'What does “Ci vediamo mercoledì alle 16 al bar” confirm?',
        options: [
          'Wednesday at 4 at the café',
          'Tuesday at 4 at the café',
          'Wednesday at 6 at the park',
          'Wednesday at 4 at the park',
        ],
        answer: 'Wednesday at 4 at the café',
        explanation: 'Mercoledì is Wednesday, alle 16 is at 4 p.m., and al bar is at the café.',
      },
    ],
  },
};
