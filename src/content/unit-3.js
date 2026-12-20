export const unit3 = {
  id: 'unit-3',
  title: 'Food, drink, and simple needs',
  subtitle: 'Ask for what you need in Swahili',
  overview:
    'Learn everyday food and drink words, say when you are hungry or thirsty, and make a polite request at a café.',
  lessons: [
    {
      id: 'unit-3-food-and-drink-words',
      title: 'Food, drink, and useful requests',
      skill: 'Vocabulary',
      duration: 15,
      intro: 'Start with useful things to eat and drink, then put them into short requests.',
      explanation: [
        {
          heading: 'Things to eat',
          body: 'Chakula means food. Wali is cooked rice; maharagwe means beans and is also commonly spelled maharage.',
          examples: [
            { text: 'chakula', en: 'food' },
            { text: 'mkate', en: 'bread' },
            { text: 'wali', en: 'cooked rice' },
            { text: 'maharagwe / maharage', en: 'beans' },
            { text: 'samaki', en: 'fish' },
            { text: 'ndizi', en: 'banana / bananas' },
          ],
        },
        {
          heading: 'Drinks and additions',
          body: 'These words are useful at a café or at home. Sukari means sugar; maziwa means milk.',
          examples: [
            { text: 'maji', en: 'water' },
            { text: 'chai', en: 'tea' },
            { text: 'kahawa', en: 'coffee' },
            { text: 'maziwa', en: 'milk' },
            { text: 'sukari', en: 'sugar' },
          ],
        },
        {
          heading: 'Say what you need',
          body: 'Learn these expressions as complete phrases: nina njaa means “I am hungry,” and nina kiu means “I am thirsty.”',
          examples: [
            { text: 'Nina njaa.', en: 'I am hungry.' },
            { text: 'Nina kiu.', en: 'I am thirsty.' },
          ],
        },
        {
          heading: 'Ask politely',
          body: 'Naomba is a polite way to ask for something. Tafadhali means please and asante means thank you. Na can mean “and” or “with”; bila means “without.”',
          examples: [
            { text: 'Naomba maji, tafadhali.', en: 'May I have water, please?' },
            { text: 'Naomba chai na maziwa, tafadhali.', en: 'May I have tea with milk, please?' },
            {
              text: 'Naomba chai bila sukari, tafadhali.',
              en: 'May I have tea without sugar, please?',
            },
            { text: 'Asante.', en: 'Thank you.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-3-vocab-water',
          type: 'choice',
          prompt: 'Which word means “water”?',
          options: ['maji', 'chai', 'mkate', 'sukari'],
          answer: 'maji',
          explanation: 'Maji means water; chai is tea and mkate is bread.',
        },
        {
          id: 'unit-3-vocab-hungry',
          type: 'choice',
          prompt: 'You are hungry. What can you say?',
          options: ['Nina njaa.', 'Nina kiu.', 'Asante.', 'Naomba maji.'],
          answer: 'Nina njaa.',
          explanation: 'Nina njaa means “I am hungry.” Nina kiu means “I am thirsty.”',
        },
        {
          id: 'unit-3-vocab-without',
          type: 'choice',
          prompt: 'What does “chai bila sukari” mean?',
          options: [
            'Tea without sugar',
            'Tea with sugar',
            'Coffee without milk',
            'Water with sugar',
          ],
          answer: 'Tea without sugar',
          explanation: 'Chai is tea, bila means without, and sukari is sugar.',
        },
        {
          id: 'unit-3-vocab-request',
          type: 'boolean',
          prompt: '“Naomba maji, tafadhali” is a polite request for water.',
          answer: true,
          explanation:
            'Naomba asks for something politely, maji is water, and tafadhali means please.',
        },
        {
          id: 'unit-3-vocab-bread',
          type: 'text',
          prompt: 'Complete “Naomba ___” to ask for bread. Write the Swahili word for bread.',
          answer: ['mkate', 'Mkate', 'MKATE', 'mkate.', 'Mkate.'],
          explanation: 'Mkate means bread, so “Naomba mkate” means “May I have bread?”',
        },
        {
          id: 'unit-3-vocab-thanks',
          type: 'choice',
          prompt: 'Someone gives you your drink. How can you thank them?',
          options: ['Asante.', 'Nina kiu.', 'Tafadhali.', 'Chakula.'],
          answer: 'Asante.',
          explanation: 'Asante means “thank you.” Tafadhali means “please.”',
        },
        {
          id: 'unit-3-vocab-full-request',
          type: 'text',
          prompt:
            'Write the full request “May I have water, please?” using naomba, maji and tafadhali.',
          answer: ['Naomba maji, tafadhali', 'Naomba maji tafadhali'],
          explanation:
            'Naomba makes a polite request, maji means water, and tafadhali means please.',
        },
      ],
    },
    {
      id: 'unit-3-reading-at-a-cafe',
      title: 'Read a café conversation',
      skill: 'Reading',
      duration: 15,
      intro: 'Read a short café conversation. Notice what Asha needs and what she asks for.',
      explanation: [
        {
          heading: 'A conversation at the café',
          body: 'Asha: Habari! Nina njaa na nina kiu. Mhudumu: Karibu. Asha: Naomba wali na maharagwe, tafadhali. Naomba maji pia. Mhudumu: Sawa. Asha: Asante.',
        },
        {
          heading: 'What it means',
          body: 'Asha: Hello! I am hungry and thirsty. Server: Welcome. Asha: May I have rice and beans, please? May I have water too? Server: All right. Asha: Thank you.',
        },
        {
          heading: 'Read for meaning',
          body: 'Mhudumu is the server. Pia means also or too. Asha asks for food and water; the conversation does not say that she asks for tea.',
          examples: [
            { text: 'mhudumu', en: 'server' },
            { text: 'pia', en: 'also / too' },
            { text: 'Habari!', en: 'Hello!' },
            { text: 'Karibu.', en: 'Welcome.' },
            { text: 'Sawa.', en: 'All right.' },
            { text: 'Naomba maji pia.', en: 'May I have water too?' },
          ],
        },
        {
          heading: 'One more useful café request',
          body: 'Menyu means menu and bili means bill. You can use the same polite request pattern with either word.',
          examples: [
            { text: 'Naomba menyu, tafadhali.', en: 'May I have the menu, please?' },
            { text: 'Naomba bili, tafadhali.', en: 'May I have the bill, please?' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-3-reading-needs',
          type: 'choice',
          prompt: 'At the start of the conversation, how does Asha feel?',
          options: [
            'Hungry and thirsty',
            'Hungry but not thirsty',
            'Thirsty but not hungry',
            'Neither hungry nor thirsty',
          ],
          answer: 'Hungry and thirsty',
          explanation: 'Asha says “Nina njaa na nina kiu”: she is hungry and thirsty.',
        },
        {
          id: 'unit-3-reading-food',
          type: 'choice',
          prompt: 'Which food does Asha request?',
          options: ['Rice and beans', 'Bread and fish', 'Rice and fish', 'Bread and beans'],
          answer: 'Rice and beans',
          explanation: 'Asha asks for wali na maharagwe: cooked rice and beans.',
        },
        {
          id: 'unit-3-reading-tea',
          type: 'boolean',
          prompt: 'In the conversation, Asha asks for tea.',
          answer: false,
          explanation: 'Asha asks for maji, water; she does not ask for chai, tea.',
        },
        {
          id: 'unit-3-reading-pia',
          type: 'choice',
          prompt: 'Asha says “Naomba maji pia.” What does pia add to her request?',
          options: ['Also / too', 'Without', 'No', 'Thank you'],
          answer: 'Also / too',
          explanation: 'Pia means “also” or “too”: Asha asks for water as well as food.',
        },
        {
          id: 'unit-3-reading-maji',
          type: 'text',
          prompt: 'In “Naomba maji pia,” which one word means water?',
          answer: ['maji', 'Maji', 'MAJI', 'maji.', 'Maji.'],
          explanation: 'Maji is water; the whole request asks for water too.',
        },
        {
          id: 'unit-3-reading-thanks',
          type: 'choice',
          prompt: 'What does Asha mean when she says “Asante”?',
          options: ['Thank you', 'Please', 'Welcome', 'I am hungry'],
          answer: 'Thank you',
          explanation: 'Asante means “thank you”; Asha uses it to express gratitude.',
        },
      ],
    },
    {
      id: 'unit-3-listening-to-an-order',
      title: 'Listen to an order',
      skill: 'Listening',
      duration: 15,
      intro:
        'Listen for the customer’s need and order. You can use the transcript to check what you hear.',
      explanation: [
        {
          heading: 'Before you listen',
          body: 'Mteja means customer and mhudumu means server. Listen for the drink, the food, and the customer’s polite words.',
          examples: [
            { text: 'Unataka chakula?', en: 'Do you want food?' },
            { text: 'Ndiyo.', en: 'Yes.' },
            { text: 'Sawa.', en: 'All right.' },
          ],
        },
        {
          heading: 'Listen for a complete request',
          body: 'Naomba introduces a request. The word after it tells you what the customer asks for; tafadhali makes the request polite.',
          examples: [
            { text: 'Nina kiu.', en: 'I am thirsty.' },
            { text: 'Naomba mkate, tafadhali.', en: 'May I have bread, please?' },
          ],
        },
      ],
      audio: {
        text: 'Mhudumu: Karibu. Mteja: Asante. Nina kiu. Naomba chai, tafadhali. Mhudumu: Sawa. Unataka chakula? Mteja: Ndiyo, naomba mkate. Mhudumu: Sawa. Mteja: Asante.',
        translation:
          'Server: Welcome. Customer: Thank you. I am thirsty. May I have tea, please? Server: All right. Do you want food? Customer: Yes, may I have bread? Server: All right. Customer: Thank you.',
      },
      exercises: [
        {
          id: 'unit-3-listening-drink',
          type: 'choice',
          prompt: 'Which drink does the customer request?',
          options: ['Tea', 'Water', 'Coffee', 'Milk'],
          answer: 'Tea',
          explanation: 'The customer says “Naomba chai”: chai means tea.',
        },
        {
          id: 'unit-3-listening-rice',
          type: 'boolean',
          prompt: 'The customer asks for rice in the conversation.',
          answer: false,
          explanation: 'The customer asks for mkate, bread, not wali, rice.',
        },
        {
          id: 'unit-3-listening-need',
          type: 'choice',
          prompt: 'What does the customer say about their need?',
          options: [
            'They are thirsty.',
            'They are hungry.',
            'They need the bill.',
            'They want a menu.',
          ],
          answer: 'They are thirsty.',
          explanation: '“Nina kiu” means “I am thirsty.”',
        },
        {
          id: 'unit-3-listening-food',
          type: 'text',
          prompt: 'Complete the food request you hear: “Naomba ___.” Write the one word for bread.',
          answer: ['mkate', 'Mkate', 'MKATE', 'mkate.', 'Mkate.'],
          explanation: 'The customer says “Naomba mkate,” asking for bread.',
        },
        {
          id: 'unit-3-listening-yes',
          type: 'choice',
          prompt: 'The server asks about food. What does the customer mean by “Ndiyo”?',
          options: ['Yes', 'No', 'Please', 'Thank you'],
          answer: 'Yes',
          explanation: 'Ndiyo means “yes”; the customer then asks for bread.',
        },
        {
          id: 'unit-3-listening-question',
          type: 'choice',
          prompt: 'What does the server ask with “Unataka chakula?”',
          options: [
            'Do you want food?',
            'Do you want water?',
            'Do you have the bill?',
            'Are you thirsty?',
          ],
          answer: 'Do you want food?',
          explanation: '“Unataka chakula?” means “Do you want food?” Chakula means food.',
        },
      ],
    },
    {
      id: 'unit-3-speaking-at-a-cafe',
      title: 'Practise speaking at a café',
      skill: 'Speaking',
      duration: 12,
      intro:
        'Practise out loud on your own or with a partner. These activities are offline and are not graded.',
      explanation: [
        {
          heading: 'Say what you need',
          body: 'Say each phrase slowly, then at a comfortable pace. Notice the difference between njaa and kiu.',
          examples: [
            { text: 'Nina njaa.', en: 'I am hungry.' },
            { text: 'Nina kiu.', en: 'I am thirsty.' },
          ],
        },
        {
          heading: 'Make a polite request',
          body: 'Use naomba before the item, add tafadhali for please, and say asante to thank the server. Na joins items or can mean with; bila means without.',
          examples: [
            { text: 'Naomba maji, tafadhali.', en: 'May I have water, please?' },
            {
              text: 'Naomba wali na maharagwe, tafadhali.',
              en: 'May I have rice and beans, please?',
            },
            {
              text: 'Naomba chai bila sukari, tafadhali.',
              en: 'May I have tea without sugar, please?',
            },
            { text: 'Asante.', en: 'Thank you.' },
          ],
        },
        {
          heading: 'Finish your visit',
          body: 'When you are ready to pay, you can politely request the bill.',
          examples: [{ text: 'Naomba bili, tafadhali.', en: 'May I have the bill, please?' }],
        },
      ],
      exercises: [
        {
          id: 'unit-3-speaking-needs',
          type: 'continue',
          prompt:
            'Say “Nina njaa” and “Nina kiu” aloud twice. Point to your stomach for hungry and imagine a drink for thirsty. Continue when you have practised.',
        },
        {
          id: 'unit-3-speaking-order',
          type: 'continue',
          prompt:
            'Pretend you are at a café. Say that you are thirsty, politely ask for water, and thank the server. Then try again with tea instead of water.',
        },
        {
          id: 'unit-3-speaking-meal',
          type: 'continue',
          prompt:
            'Practise ordering rice and beans, then tea without sugar. Use naomba and tafadhali. Finish by asking for the bill and saying asante.',
        },
        {
          id: 'unit-3-speaking-role-play',
          type: 'continue',
          prompt:
            'With a partner or on your own, act out both parts: the server welcomes the customer and asks “Unataka chakula?” The customer answers “Ndiyo,” requests bread, and says thank you.',
        },
      ],
    },
  ],
  summary: {
    title: 'Review: food and simple requests',
    points: [
      'Maji is water, chai is tea, kahawa is coffee, and maziwa is milk.',
      'Mkate is bread, wali is cooked rice, and maharagwe (also maharage) means beans.',
      'Nina njaa means “I am hungry”; nina kiu means “I am thirsty.”',
      'Use naomba to ask for something, tafadhali for please, and asante for thank you.',
      'Na can mean “and” or “with”; bila means “without.” Chai bila sukari is tea without sugar.',
      'At a café, ask “Naomba menyu, tafadhali” for the menu or “Naomba bili, tafadhali” for the bill.',
      'Unataka chakula? asks “Do you want food?” Ndiyo means yes, and pia means also or too.',
    ],
  },
  exam: {
    id: 'unit-3-exam',
    title: 'Unit 3 review',
    exercises: [
      {
        id: 'unit-3-exam-water',
        type: 'choice',
        prompt: 'Which Swahili word means “water”?',
        options: ['maji', 'maziwa', 'chai', 'mkate'],
        answer: 'maji',
        explanation: 'Maji means water; maziwa means milk.',
      },
      {
        id: 'unit-3-exam-hungry',
        type: 'text',
        prompt: 'Complete “Nina ___” to say “I am hungry.” Write one word.',
        answer: ['njaa', 'Njaa', 'NJAA', 'njaa.', 'Njaa.'],
        explanation: '“Nina njaa” means “I am hungry”; “Nina kiu” means “I am thirsty.”',
      },
      {
        id: 'unit-3-exam-polite-request',
        type: 'choice',
        prompt: 'Which is a polite way to request water?',
        options: ['Naomba maji, tafadhali.', 'Nina njaa.', 'Naomba mkate, tafadhali.', 'Asante.'],
        answer: 'Naomba maji, tafadhali.',
        explanation: 'Naomba makes a request, maji is water, and tafadhali means please.',
      },
      {
        id: 'unit-3-exam-no-sugar',
        type: 'boolean',
        prompt: '“Chai bila sukari” means tea without sugar.',
        answer: true,
        explanation: 'Chai is tea, bila means without, and sukari means sugar.',
      },
      {
        id: 'unit-3-exam-beans',
        type: 'text',
        prompt: 'Complete “wali na ___” to say “rice and beans.” Write the Swahili word for beans.',
        answer: [
          'maharagwe',
          'Maharagwe',
          'MAHARAGWE',
          'maharagwe.',
          'Maharagwe.',
          'maharage',
          'Maharage',
          'MAHARAGE',
          'maharage.',
          'Maharage.',
        ],
        explanation:
          'Maharagwe, also spelled maharage, means beans; wali na maharagwe is rice and beans.',
      },
      {
        id: 'unit-3-exam-bill',
        type: 'choice',
        prompt: 'At the end of a meal, what does “Naomba bili, tafadhali” ask for?',
        options: ['The bill', 'The menu', 'Some water', 'Some bread'],
        answer: 'The bill',
        explanation: 'Bili means bill, so this politely asks for the bill.',
      },
      {
        id: 'unit-3-exam-read-order',
        type: 'choice',
        prompt: 'Read “Naomba chai na mkate, tafadhali.” What is the order?',
        options: ['Tea and bread', 'Coffee and rice', 'Water and beans', 'Tea and fish'],
        answer: 'Tea and bread',
        explanation: 'Chai is tea, mkate is bread, and na joins them as “and.”',
      },
      {
        id: 'unit-3-exam-thank-you',
        type: 'choice',
        prompt: 'What can you say to thank the server?',
        options: ['Asante.', 'Ndiyo.', 'Bila.', 'Nina kiu.'],
        answer: 'Asante.',
        explanation: 'Asante means “thank you”; ndiyo means “yes.”',
      },
      {
        id: 'unit-3-exam-thirsty',
        type: 'boolean',
        prompt: '“Nina kiu” means “I am thirsty.”',
        answer: true,
        explanation: 'Nina kiu expresses thirst; nina njaa expresses hunger.',
      },
      {
        id: 'unit-3-exam-food-question',
        type: 'choice',
        prompt: 'A server asks “Unataka chakula?” What are they asking?',
        options: ['Do you want food?', 'Do you want tea?', 'Are you thirsty?', 'Is this the bill?'],
        answer: 'Do you want food?',
        explanation: '“Unataka chakula?” means “Do you want food?” Chakula means food.',
      },
    ],
  },
};
