export const italianUnit5 = {
  id: 'it-unit-5',
  title: 'Around town',
  subtitle: 'Find places and ask for directions',
  overview:
    'Find useful places in town, say where they are and ask for directions. Practice a courteous street exchange, read a simple map and talk about local transport.',
  lessons: [
    {
      id: 'it-unit-5-vocabulary',
      title: 'Places and locations',
      skill: 'Vocabulary',
      duration: 15,
      intro:
        'Learn the names of useful places and describe what is nearby. Notice whether there is one place or more than one.',
      explanation: [
        {
          heading: 'Places in town',
          body: 'Learn each place with its article. La stazione is a station, la fermata is a stop, and la farmacia is a pharmacy. Il museo is a museum and il supermercato is a supermarket.',
          examples: [
            { text: 'la stazione', en: 'the station' },
            { text: "l'ospedale", en: 'the hospital' },
            { text: 'la farmacia', en: 'the pharmacy' },
            { text: 'il museo', en: 'the museum' },
            { text: 'la fermata', en: 'the stop' },
            { text: 'il supermercato', en: 'the supermarket' },
          ],
        },
        {
          heading: 'There is, there are',
          body: "Use c'è before a singular noun and ci sono before a plural noun. The apostrophe in c'è matters. These expressions say that something exists or is present, rather than identifying a particular place.",
          examples: [
            { text: "C'è una farmacia.", en: 'There is a pharmacy.' },
            { text: 'Ci sono due fermate.', en: 'There are two stops.' },
            { text: "C'è un museo qui?", en: 'Is there a museum here?' },
          ],
        },
        {
          heading: 'Where is it?',
          body: "Ask Dov'è...? for one known place and Dove sono...? for more than one. Use è or sono to locate the known places. Vicino a means near; di fronte a means opposite; a destra and a sinistra mean on the right and on the left.",
          examples: [
            { text: "Dov'è la farmacia?", en: 'Where is the pharmacy?' },
            { text: 'È vicino alla stazione.', en: 'It is near the station.' },
            {
              text: 'Il museo è di fronte al supermercato.',
              en: 'The museum is opposite the supermarket.',
            },
            { text: 'Le fermate sono a sinistra.', en: 'The stops are on the left.' },
          ],
        },
        {
          heading: 'Useful preposition combinations',
          body: "When a is followed by the definite article, it usually combines with it: a + il = al, a + la = alla and a + l' = all'. This happens after vicino a and di fronte a too. In via Roma means on Via Roma; in does not combine with the street name here.",
          examples: [
            { text: 'vicino al museo', en: 'near the museum' },
            { text: 'di fronte alla farmacia', en: 'opposite the pharmacy' },
            { text: "vicino all'ospedale", en: 'near the hospital' },
            { text: 'in via Roma', en: 'on Via Roma' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-5-vocabulary-pharmacy',
          type: 'choice',
          prompt: 'Where can you find a pharmacy?',
          options: ['la farmacia', 'la fermata', 'la stazione', 'il museo'],
          answer: 'la farmacia',
          explanation: 'La farmacia means the pharmacy; la fermata is a stop.',
        },
        {
          id: 'it-unit-5-vocabulary-singular',
          type: 'choice',
          prompt: 'Choose the sentence meaning “There is a museum.”',
          options: ["C'è un museo.", 'Ci sono un museo.', "C'è due musei.", 'Sono un museo.'],
          answer: "C'è un museo.",
          explanation: "Use c'è with the singular un museo.",
        },
        {
          id: 'it-unit-5-vocabulary-plural',
          type: 'boolean',
          prompt: '“Ci sono due fermate” means “There are two stops.”',
          answer: true,
          explanation: 'Ci sono introduces plural things, here due fermate.',
        },
        {
          id: 'it-unit-5-vocabulary-opposite',
          type: 'choice',
          prompt: 'What does “Il museo è di fronte alla farmacia” mean?',
          options: [
            'The museum is opposite the pharmacy.',
            'The museum is inside the pharmacy.',
            'The pharmacy is near the station.',
            'There are two museums.',
          ],
          answer: 'The museum is opposite the pharmacy.',
          explanation: 'Di fronte a means opposite; a + la becomes alla.',
        },
        {
          id: 'it-unit-5-vocabulary-contraction',
          type: 'text',
          prompt: 'Complete “vicino ___ museo” (near the museum). Type the missing contraction.',
          answer: ['al'],
          explanation: 'A + il combines as al: vicino al museo.',
        },
      ],
    },
    {
      id: 'it-unit-5-reading',
      title: 'A small town map',
      skill: 'Reading',
      duration: 14,
      intro:
        'Read a simple map description and a bus-stop sign. Use the place names and location words to picture the street.',
      explanation: [
        {
          heading: 'Read the map',
          body: "Map note: “In via Roma c'è una farmacia. La farmacia è vicino alla stazione. Di fronte alla farmacia c'è un museo. Il supermercato è a destra della stazione.” The pharmacy is near the station, the museum is opposite the pharmacy, and the supermarket is to the right of the station.",
          examples: [
            { text: 'in via Roma', en: 'on Via Roma' },
            { text: 'a destra della stazione', en: 'to the right of the station' },
          ],
        },
        {
          heading: 'Another useful contraction',
          body: 'A destra di means to the right of, and a sinistra di means to the left of. Before la, di + la becomes della; before il, di + il becomes del. Here these phrases describe positions on the map rather than an instruction to turn.',
          examples: [
            { text: 'a destra della stazione', en: 'to the right of the station' },
            { text: 'a sinistra del museo', en: 'to the left of the museum' },
          ],
        },
        {
          heading: 'Read a sign',
          body: 'Bus-stop sign: “FERMATA AUTOBUS — Linea 2 — Stazione → Museo”. Fermata means stop, autobus means bus and linea means route or line. The arrow shows the direction of this service: from the station toward the museum.',
          examples: [
            { text: 'fermata autobus', en: 'bus stop' },
            { text: 'linea 2', en: 'route 2' },
            { text: 'Stazione → Museo', en: 'Station → Museum' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-5-reading-street',
          type: 'choice',
          prompt: 'According to the map note, what is on Via Roma?',
          options: ['A pharmacy', 'A hospital', 'Two stations', 'A school'],
          answer: 'A pharmacy',
          explanation: "The note says “In via Roma c'è una farmacia.”",
        },
        {
          id: 'it-unit-5-reading-opposite',
          type: 'choice',
          prompt: 'What is opposite the pharmacy?',
          options: ['The museum', 'The station', 'The supermarket', 'The hospital'],
          answer: 'The museum',
          explanation: "“Di fronte alla farmacia c'è un museo” places the museum opposite it.",
        },
        {
          id: 'it-unit-5-reading-position',
          type: 'boolean',
          prompt: 'The supermarket is to the left of the station on the map.',
          answer: false,
          explanation: 'The supermarket is a destra della stazione: to the right of the station.',
        },
        {
          id: 'it-unit-5-reading-sign',
          type: 'choice',
          prompt: 'On the sign, where is route 2 heading from the station?',
          options: ['The museum', 'The hospital', 'The pharmacy', 'The supermarket'],
          answer: 'The museum',
          explanation: 'The arrow in “Stazione → Museo” points toward the museum.',
        },
        {
          id: 'it-unit-5-reading-line',
          type: 'text',
          prompt: 'What route number appears on the bus-stop sign? Type the digit.',
          answer: ['2'],
          explanation: 'The sign says “Linea 2.”',
        },
      ],
    },
    {
      id: 'it-unit-5-listening',
      title: 'Ask a passerby',
      skill: 'Listening',
      duration: 14,
      intro:
        'Listen to a visitor asking for the station. Replay the exchange, or use the transcript if audio is unavailable.',
      explanation: [
        {
          heading: 'A courteous question',
          body: "Scusi is a polite way to get a stranger's attention. Dov'è la stazione? asks where the station is. The reply starts with Sì, certo, meaning “Yes, of course.”",
          examples: [
            { text: "Scusi, dov'è la stazione?", en: 'Excuse me, where is the station?' },
            { text: 'Sì, certo.', en: 'Yes, of course.' },
          ],
        },
        {
          heading: 'Follow the instructions',
          body: 'Vada and giri are courteous singular instructions used when addressing someone as Lei: go and turn. Sempre dritto means straight ahead, and poi means then. A destra tells you to turn right.',
          examples: [
            { text: 'Vada sempre dritto.', en: 'Go straight ahead.' },
            { text: 'Poi giri a destra.', en: 'Then turn right.' },
          ],
        },
        {
          heading: 'Listen for landmarks and transport',
          body: "The station is near the pharmacy. At the station there are two bus stops: alla stazione means at the station, and dell'autobus means of the bus. Grazie mille is an emphatic thank-you; prego is a common reply.",
          examples: [
            {
              text: 'La stazione è vicino alla farmacia.',
              en: 'The station is near the pharmacy.',
            },
            { text: "due fermate dell'autobus", en: 'two bus stops' },
            { text: 'Grazie mille! — Prego!', en: "Thank you very much! — You're welcome!" },
          ],
        },
      ],
      audio: {
        text: "Scusi, dov'è la stazione? Sì, certo. Vada sempre dritto, poi giri a destra. La stazione è vicino alla farmacia. Alla stazione ci sono due fermate dell'autobus. Grazie mille! Prego!",
        translation:
          "Excuse me, where is the station? Yes, of course. Go straight ahead, then turn right. The station is near the pharmacy. At the station there are two bus stops. Thank you very much! You're welcome!",
      },
      exercises: [
        {
          id: 'it-unit-5-listening-destination',
          type: 'choice',
          prompt: 'What place does the visitor ask for?',
          options: ['The station', 'The museum', 'The hospital', 'The supermarket'],
          answer: 'The station',
          explanation: "The visitor asks “Dov'è la stazione?”",
        },
        {
          id: 'it-unit-5-listening-first',
          type: 'choice',
          prompt: 'What should the visitor do first?',
          options: ['Go straight ahead', 'Turn left', 'Take a bus', 'Turn right immediately'],
          answer: 'Go straight ahead',
          explanation: 'Vada sempre dritto comes before poi giri a destra.',
        },
        {
          id: 'it-unit-5-listening-turn',
          type: 'boolean',
          prompt: 'After going straight, the visitor should turn left.',
          answer: false,
          explanation: 'Giri a destra means turn right, not left.',
        },
        {
          id: 'it-unit-5-listening-landmark',
          type: 'choice',
          prompt: 'What is the station near?',
          options: ['The pharmacy', 'The museum', 'The hospital', 'The supermarket'],
          answer: 'The pharmacy',
          explanation: 'La stazione è vicino alla farmacia means the station is near the pharmacy.',
        },
        {
          id: 'it-unit-5-listening-stops',
          type: 'choice',
          prompt: 'How many bus stops are at the station?',
          options: ['Two', 'One', 'Three', 'Four'],
          answer: 'Two',
          explanation: "The speaker says “ci sono due fermate dell'autobus.”",
        },
      ],
    },
    {
      id: 'it-unit-5-speaking',
      title: 'Ask and give directions',
      skill: 'Speaking',
      duration: 12,
      intro:
        'Say these short exchanges aloud. These activities are self-reported: continue when you have practiced.',
      explanation: [
        {
          heading: 'Ask a stranger',
          body: "Start with Scusi, then name the place: Dov'è la farmacia? You can also ask whether there is a place nearby with C'è una farmacia qui vicino? Finish with Grazie or Grazie mille.",
          examples: [
            { text: "Scusi, dov'è la farmacia?", en: 'Excuse me, where is the pharmacy?' },
            { text: "C'è una farmacia qui vicino?", en: 'Is there a pharmacy near here?' },
          ],
        },
        {
          heading: 'Give courteous directions',
          body: 'When giving directions politely to one stranger, use the Lei forms vada and giri. Combine them with sempre dritto, a destra or a sinistra, and poi for the next step.',
          examples: [
            {
              text: 'Vada sempre dritto, poi giri a sinistra.',
              en: 'Go straight ahead, then turn left.',
            },
            { text: 'Giri a destra.', en: 'Turn right.' },
          ],
        },
        {
          heading: 'Talk to a friend',
          body: 'With one friend you address as tu, use the informal forms vai and gira instead. Scusa is the informal equivalent of Scusi. Do not mix the informal forms with the courteous forms in the same practice exchange.',
          examples: [
            { text: "Scusa, dov'è il museo?", en: 'Excuse me, where is the museum? (informal)' },
            {
              text: 'Vai sempre dritto, poi gira a destra.',
              en: 'Go straight ahead, then turn right. (informal)',
            },
          ],
        },
        {
          heading: 'Add a landmark',
          body: "A landmark helps the listener check the destination. Say È vicino alla stazione or È di fronte al museo. If you do not know, say Non lo so: “I don't know.”",
          examples: [
            { text: 'È vicino alla stazione.', en: 'It is near the station.' },
            { text: 'Non lo so.', en: "I don't know." },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-5-speaking-ask',
          type: 'continue',
          prompt: 'Ask a stranger where the pharmacy is, beginning with Scusi. Then say thank you.',
        },
        {
          id: 'it-unit-5-speaking-courteous',
          type: 'continue',
          prompt: 'Give a stranger two directions: go straight, then turn left. Use vada and giri.',
        },
        {
          id: 'it-unit-5-speaking-informal',
          type: 'continue',
          prompt:
            'Ask a friend where the museum is, then answer as the friend: go straight and turn right.',
        },
        {
          id: 'it-unit-5-speaking-landmark',
          type: 'continue',
          prompt: 'Describe a place as near the station and another as opposite the museum.',
        },
        {
          id: 'it-unit-5-speaking-roleplay',
          type: 'continue',
          prompt:
            'Role-play both sides of a courteous exchange: ask for the station, give directions and a landmark, then thank the speaker.',
        },
      ],
    },
    {
      id: 'it-unit-5-writing',
      title: 'Write a town note',
      skill: 'Writing',
      duration: 12,
      intro:
        'Write a short map note and directions. These activities are self-reported; compare your work with the examples.',
      explanation: [
        {
          heading: 'Introduce places',
          body: "Write c'è for one place and ci sono for more than one. Remember the apostrophe and accent in c'è. Use a number to make a plural statement clear.",
          examples: [
            { text: "C'è una farmacia in via Roma.", en: 'There is a pharmacy on Via Roma.' },
            { text: 'Ci sono due fermate.', en: 'There are two stops.' },
          ],
        },
        {
          heading: 'Locate a known place',
          body: 'Use è for a singular place and sono for plural places. Add a location phrase such as vicino alla stazione or di fronte al museo. The preposition combines with the article: a + la = alla, a + il = al.',
          examples: [
            {
              text: 'La farmacia è vicino alla stazione.',
              en: 'The pharmacy is near the station.',
            },
            {
              text: 'Le fermate sono di fronte al museo.',
              en: 'The stops are opposite the museum.',
            },
          ],
        },
        {
          heading: 'Write steps in order',
          body: 'For a note to one friend, use informal vai and gira. Use poi to connect steps, and add a landmark. For a stranger, use the courteous vada and giri instead.',
          examples: [
            {
              text: 'Vai dritto, poi gira a sinistra.',
              en: 'Go straight, then turn left. (to a friend)',
            },
            { text: 'Il museo è vicino alla farmacia.', en: 'The museum is near the pharmacy.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-5-writing-places',
          type: 'continue',
          prompt:
            "Write two sentences about an imaginary street: one with c'è and one with ci sono.",
        },
        {
          id: 'it-unit-5-writing-location',
          type: 'continue',
          prompt: 'Write where a pharmacy is in relation to a station, using vicino alla.',
        },
        {
          id: 'it-unit-5-writing-note',
          type: 'continue',
          prompt:
            'Write a note to a friend: go straight, turn left, and find the museum near the pharmacy.',
        },
        {
          id: 'it-unit-5-writing-polite',
          type: 'continue',
          prompt: 'Rewrite your two direction steps politely for a stranger, using vada and giri.',
        },
        {
          id: 'it-unit-5-writing-map',
          type: 'continue',
          prompt:
            'Sketch a small imaginary map and write three sentences locating its places, including one opposite another.',
        },
      ],
    },
  ],
  summary: {
    title: 'Your town and directions toolkit',
    points: [
      "Places include la stazione (station), la farmacia (pharmacy), il museo (museum), l'ospedale (hospital) and la fermata (stop).",
      "Use c'è with one: C'è una farmacia. Use ci sono with more than one: Ci sono due fermate.",
      "Ask Dov'è la stazione? for a known singular place; Dove sono le fermate? asks about plural places. Locate them with è or sono.",
      'Vicino a means near; di fronte a means opposite. A destra di and a sinistra di mean to the right and left of.',
      "Combine prepositions and articles: a + il = al, a + la = alla, a + l' = all'; di + il = del and di + la = della. Use in via Roma for on Via Roma.",
      'For a stranger say Scusi, vada dritto and giri a destra or a sinistra. For one friend use Scusa, vai and gira.',
      'Fermata autobus is a bus stop; linea is a route. Grazie mille and prego close a courteous exchange.',
    ],
  },
  exam: {
    id: 'it-unit-5-exam',
    title: 'Around town check-in',
    exercises: [
      {
        id: 'it-unit-5-exam-singular',
        type: 'choice',
        prompt: 'Choose “There is a hospital.”',
        options: [
          "C'è un ospedale.",
          'Ci sono un ospedale.',
          "C'è due ospedali.",
          'Sono un ospedale.',
        ],
        answer: "C'è un ospedale.",
        explanation: "C'è introduces a singular place: un ospedale.",
      },
      {
        id: 'it-unit-5-exam-plural',
        type: 'choice',
        prompt: 'Complete: “___ due fermate.”',
        options: ['Ci sono', "C'è", 'È', 'Dovʼè'],
        answer: 'Ci sono',
        explanation: 'Due fermate is plural, so use ci sono.',
      },
      {
        id: 'it-unit-5-exam-where',
        type: 'choice',
        prompt: 'How do you ask where the museum is?',
        options: ["Dov'è il museo?", 'Dove sono il museo?', "C'è due musei?", 'Dovʼè le fermate?'],
        answer: "Dov'è il museo?",
        explanation: "Dov'è asks where one known place is.",
      },
      {
        id: 'it-unit-5-exam-near',
        type: 'text',
        prompt: 'Complete “vicino ___ stazione” (near the station). Type the contraction.',
        answer: ['alla'],
        explanation: 'A + la becomes alla: vicino alla stazione.',
      },
      {
        id: 'it-unit-5-exam-opposite',
        type: 'boolean',
        prompt: '“La farmacia è di fronte al museo” means the pharmacy is opposite the museum.',
        answer: true,
        explanation: 'Di fronte a means opposite; a + il becomes al.',
      },
      {
        id: 'it-unit-5-exam-courteous',
        type: 'choice',
        prompt: 'Which instruction politely tells a stranger to turn left?',
        options: ['Giri a sinistra.', 'Gira a destra.', 'Vai dritto.', 'Giri a destra.'],
        answer: 'Giri a sinistra.',
        explanation: 'Giri is the courteous form and a sinistra means left.',
      },
      {
        id: 'it-unit-5-exam-informal',
        type: 'choice',
        prompt: 'Which direction would you give one friend informally?',
        options: [
          'Vai dritto, poi gira a destra.',
          'Vada dritto, poi giri a destra.',
          'Scusi, giri a sinistra.',
          'Ci sono due fermate.',
        ],
        answer: 'Vai dritto, poi gira a destra.',
        explanation: 'Vai and gira are informal singular forms; vada and giri are courteous.',
      },
      {
        id: 'it-unit-5-exam-sign',
        type: 'choice',
        prompt: 'A sign says “Fermata autobus — Linea 2”. What does it mark?',
        options: [
          'A bus stop for route 2',
          'A museum entrance',
          'A pharmacy on the left',
          'Two train stations',
        ],
        answer: 'A bus stop for route 2',
        explanation: 'Fermata autobus means bus stop, and linea 2 is route 2.',
      },
      {
        id: 'it-unit-5-exam-map',
        type: 'choice',
        prompt: 'A map says “Il museo è a sinistra della stazione.” Where is the museum?',
        options: [
          'To the left of the station',
          'To the right of the station',
          'Opposite the station',
          'Inside the station',
        ],
        answer: 'To the left of the station',
        explanation: 'A sinistra della stazione means to the left of the station.',
      },
    ],
  },
};
