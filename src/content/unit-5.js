// Language references: University of Wisconsin–Madison, Essential Travel Phrases in Swahili
// https://wisc.pb.unizin.org/lctlresources/chapter/essential-travel-phrases-in-swahili/
// Swahili Online Classes, How to Ask for and Give Directions in Swahili
// https://www.swahilionlineclasses.co.ke/2026/12/how-to-ask-for-and-give-directions-in.html
// Elon.io, Ordering and asking prices
// https://elon.io/learn-swahili/lesson/ordering-and-asking-prices-(naomba%E2%80%A6-bei-gani-)

export const unit5 = {
  id: 'unit-5',
  title: 'Around town',
  subtitle: 'Find a place and ask the price',
  overview:
    'Name familiar places, ask where they are, follow simple directions, and practise a short exchange in a shop.',
  lessons: [
    {
      id: 'unit-5-town-vocabulary',
      title: 'Places, directions, and prices',
      skill: 'Vocabulary',
      duration: 18,
      intro: 'Learn a few places in town and the phrases you can use to find them or ask a price.',
      explanation: [
        {
          heading: 'Places in town',
          body: 'These familiar places can help you ask for a destination or identify a landmark.',
          examples: [
            { text: 'duka', en: 'shop' },
            { text: 'soko', en: 'market' },
            { text: 'benki', en: 'bank' },
            { text: 'shule', en: 'school' },
            { text: 'hospitali', en: 'hospital' },
            { text: 'kituo cha basi', en: 'bus stop / bus station' },
          ],
        },
        {
          heading: 'Ask where',
          body: 'Start with samahani, “excuse me.” Wapi means “where?” The word for “is located” changes with the place: use liko with duka and soko, iko with benki, shule and hospitali, and kiko with kituo cha basi. Learn each question as a phrase.',
          examples: [
            { text: 'Samahani, duka liko wapi?', en: 'Excuse me, where is the shop?' },
            { text: 'Soko liko wapi?', en: 'Where is the market?' },
            { text: 'Benki iko wapi?', en: 'Where is the bank?' },
            { text: 'Kituo cha basi kiko wapi?', en: 'Where is the bus stop?' },
          ],
        },
        {
          heading: 'Near, left, and right',
          body: 'Karibu na means “near” a named place. On its own, karibu can also mean “welcome.” Kushoto is left, kulia is right, and moja kwa moja is straight ahead. Nenda means “go”; geuka means “turn” when addressing one person.',
          examples: [
            { text: 'Duka liko karibu na benki.', en: 'The shop is near the bank.' },
            { text: 'Geuka kushoto.', en: 'Turn left.' },
            { text: 'Geuka kulia.', en: 'Turn right.' },
            { text: 'Nenda moja kwa moja.', en: 'Go straight ahead.' },
          ],
        },
        {
          heading: 'Ask a price',
          body: 'Bei means price. Ask “Mkate ni bei gani?” for the price of bread. Shilingi means shillings; kumi is ten and tano is five, as in the earlier numbers lesson. The small prices in this unit are imaginary practice amounts, not real price advice. Naomba makes a polite request.',
          examples: [
            { text: 'Mkate ni bei gani?', en: 'How much is the bread?' },
            { text: 'Ni shilingi kumi.', en: 'It is ten shillings.' },
            { text: 'Naomba mkate, tafadhali.', en: 'May I have bread, please?' },
            { text: 'Asante.', en: 'Thank you.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-5-vocab-shop',
          type: 'choice',
          prompt: 'Which word means “shop”?',
          options: ['duka', 'shule', 'soko', 'benki'],
          answer: 'duka',
          explanation: 'Duka means shop; soko is market, shule is school, and benki is bank.',
        },
        {
          id: 'unit-5-vocab-market-question',
          type: 'choice',
          prompt: 'Which question asks “Where is the market?”',
          options: ['Soko liko wapi?', 'Soko iko wapi?', 'Benki iko wapi?', 'Duka liko wapi?'],
          answer: 'Soko liko wapi?',
          explanation: 'Soko is market, liko agrees with soko, and wapi asks where.',
        },
        {
          id: 'unit-5-vocab-near',
          type: 'boolean',
          prompt: '“Benki iko karibu na shule” says that the bank is near the school.',
          answer: true,
          explanation: 'Benki is bank, shule is school, and karibu na means “near.”',
        },
        {
          id: 'unit-5-vocab-right',
          type: 'choice',
          prompt: 'What does “Geuka kulia” mean?',
          options: ['Turn right', 'Turn left', 'Go straight', 'Where is the bank?'],
          answer: 'Turn right',
          explanation: 'Geuka means turn and kulia means right; kushoto means left.',
        },
        {
          id: 'unit-5-vocab-left',
          type: 'text',
          prompt: 'Complete “Geuka ___” to say “Turn left.” Write the one missing Swahili word.',
          answer: ['kushoto'],
          explanation: 'Kushoto means left, so “Geuka kushoto” means “Turn left.”',
        },
        {
          id: 'unit-5-vocab-price',
          type: 'choice',
          prompt: 'What amount is “shilingi kumi”?',
          options: ['Ten shillings', 'Five shillings', 'Two shillings', 'Ten bananas'],
          answer: 'Ten shillings',
          explanation: 'Shilingi means shillings and kumi means ten.',
        },
        {
          id: 'unit-5-vocab-full-question',
          type: 'text',
          prompt: 'Write the full question “Where is the market?” using soko, liko and wapi.',
          answer: ['Soko liko wapi'],
          explanation: 'Soko is market, liko agrees with soko, and wapi asks where.',
        },
      ],
    },
    {
      id: 'unit-5-reading-find-the-shop',
      title: 'Read a trip to the shop',
      skill: 'Reading',
      duration: 16,
      intro: 'Read two short scenes: Asha asks for directions, then asks about bread at the shop.',
      explanation: [
        {
          heading: 'On the way and at the shop',
          body: 'First read the Swahili. Asha speaks to Juma, then to the shopkeeper. The price is an imaginary practice price.',
          examples: [
            {
              text: 'Asha: Samahani, duka liko wapi? Juma: Liko karibu na shule. Nenda moja kwa moja, kisha geuka kushoto. Asha: Asante!',
              en: 'Asha: Excuse me, where is the shop? Juma: It is near the school. Go straight ahead, then turn left. Asha: Thank you!',
            },
            {
              text: 'Asha: Mkate ni bei gani? Muuzaji: Ni shilingi kumi. Asha: Sawa, naomba mkate, tafadhali. Muuzaji: Sawa. Asha: Asante.',
              en: 'Asha: How much is the bread? Seller: It is ten shillings. Asha: All right, may I have bread, please? Seller: All right. Asha: Thank you.',
            },
          ],
        },
        {
          heading: 'Follow the directions',
          body: 'Liko refers back to duka, the shop. Karibu na introduces the nearby landmark, shule, the school. Kisha means “then,” so going straight comes before turning left.',
          examples: [
            { text: 'Liko karibu na shule.', en: 'It is near the school.' },
            {
              text: 'Nenda moja kwa moja, kisha geuka kushoto.',
              en: 'Go straight ahead, then turn left.',
            },
          ],
        },
        {
          heading: 'At the counter',
          body: 'Muuzaji means seller. Asha asks the price with ni bei gani, hears shilingi kumi, and makes a polite request with naomba. Sawa means “all right.”',
          examples: [
            { text: 'Mkate ni bei gani?', en: 'How much is the bread?' },
            { text: 'Sawa, naomba mkate, tafadhali.', en: 'All right, may I have bread, please?' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-5-reading-destination',
          type: 'choice',
          prompt: 'Which place is Asha trying to find?',
          options: ['The shop', 'The bank', 'The hospital', 'The bus stop'],
          answer: 'The shop',
          explanation: 'Asha asks “Duka liko wapi?” Duka means shop.',
        },
        {
          id: 'unit-5-reading-landmark',
          type: 'choice',
          prompt: 'In the conversation, what is the shop near?',
          options: ['The school', 'The bank', 'The market', 'The hospital'],
          answer: 'The school',
          explanation: 'Juma says “Liko karibu na shule”: it is near the school.',
        },
        {
          id: 'unit-5-reading-order',
          type: 'choice',
          prompt: 'Which directions does Juma give, in order?',
          options: [
            'Go straight, then turn left.',
            'Turn left, then go straight.',
            'Go straight, then turn right.',
            'Turn right, then go straight.',
          ],
          answer: 'Go straight, then turn left.',
          explanation:
            '“Nenda moja kwa moja” is go straight; “kisha geuka kushoto” is then turn left.',
        },
        {
          id: 'unit-5-reading-price',
          type: 'boolean',
          prompt: 'In the shop scene, the seller says the bread is five shillings.',
          answer: false,
          explanation: 'The seller says “shilingi kumi,” ten shillings, not shilingi tano, five.',
        },
        {
          id: 'unit-5-reading-question',
          type: 'choice',
          prompt: 'Why does Asha ask “Mkate ni bei gani?”',
          options: [
            'To ask the price of bread',
            'To ask where the school is',
            'To request a drink',
            'To say thank you',
          ],
          answer: 'To ask the price of bread',
          explanation: 'Mkate is bread and “ni bei gani?” asks what the price is.',
        },
        {
          id: 'unit-5-reading-bread',
          type: 'text',
          prompt: 'What one Swahili word does Asha use for bread? Write that word.',
          answer: ['mkate'],
          explanation: 'Asha says mkate when asking the price and requesting the bread.',
        },
      ],
    },
    {
      id: 'unit-5-listening-town-and-shop',
      title: 'Listen for a stop and a price',
      skill: 'Listening',
      duration: 16,
      intro:
        'Listen to two short scenes. Notice the landmark and direction in the first, and the item and price in the second.',
      explanation: [
        {
          heading: 'Before you listen',
          body: 'In the first scene Rehema asks Musa for directions. Kituo cha basi is a bus stop or station, and kiko agrees with kituo. In the second scene she speaks to a seller.',
          examples: [
            { text: 'Soko liko wapi?', en: 'Where is the market?' },
            { text: 'Liko karibu na shule.', en: 'It is near the school.' },
          ],
        },
        {
          heading: 'Listen for the order and the amount',
          body: 'Kisha means “then.” Listen for the order of the directions, then for the item and its price. Moja is one, tano is five, and kumi is ten. The price you will hear is imaginary.',
          examples: [
            { text: 'kisha', en: 'then' },
            { text: 'moja', en: 'one' },
            { text: 'tano', en: 'five' },
            { text: 'kumi', en: 'ten' },
            { text: 'Mkate ni bei gani?', en: 'How much is the bread?' },
            { text: 'Ni shilingi kumi.', en: 'It is ten shillings.' },
          ],
        },
      ],
      audio: {
        text: 'Rehema: Samahani, kituo cha basi kiko wapi? Musa: Kiko karibu na benki. Nenda moja kwa moja, kisha geuka kulia. Rehema: Asante. Rehema: Ndizi moja ni bei gani? Muuzaji: Ni shilingi tano. Rehema: Sawa, naomba ndizi moja, tafadhali. Muuzaji: Sawa. Rehema: Asante.',
        translation:
          'Rehema: Excuse me, where is the bus stop? Musa: It is near the bank. Go straight ahead, then turn right. Rehema: Thank you. Rehema: How much is one banana? Seller: It is five shillings. Rehema: All right, may I have one banana, please? Seller: All right. Rehema: Thank you.',
      },
      exercises: [
        {
          id: 'unit-5-listening-destination',
          type: 'choice',
          prompt: 'What is Rehema looking for in the first scene?',
          options: ['The bus stop', 'The market', 'The school', 'The hospital'],
          answer: 'The bus stop',
          explanation: 'Rehema asks for the “kituo cha basi,” the bus stop or station.',
        },
        {
          id: 'unit-5-listening-landmark',
          type: 'choice',
          prompt: 'Which landmark is near the bus stop?',
          options: ['The bank', 'The school', 'The shop', 'The market'],
          answer: 'The bank',
          explanation: 'Musa says “Kiko karibu na benki”: it is near the bank.',
        },
        {
          id: 'unit-5-listening-direction',
          type: 'boolean',
          prompt: 'Musa tells Rehema to turn left after going straight.',
          answer: false,
          explanation: 'He says “geuka kulia,” turn right; kushoto would mean left.',
        },
        {
          id: 'unit-5-listening-first-step',
          type: 'choice',
          prompt: 'What does Musa tell Rehema to do before turning?',
          options: ['Go straight', 'Turn left', 'Find the school', 'Buy bread'],
          answer: 'Go straight',
          explanation:
            '“Nenda moja kwa moja” means go straight; kisha introduces the turn afterward.',
        },
        {
          id: 'unit-5-listening-item',
          type: 'choice',
          prompt: 'What does Rehema request in the second scene?',
          options: ['One banana', 'Bread', 'Tea', 'Two bananas'],
          answer: 'One banana',
          explanation: '“Naomba ndizi moja” requests one banana; moja means one.',
        },
        {
          id: 'unit-5-listening-price',
          type: 'text',
          prompt:
            'How many shillings does the seller ask for the banana? Write the number in digits.',
          answer: ['5'],
          explanation: 'The seller says “shilingi tano”; tano means five.',
        },
      ],
    },
    {
      id: 'unit-5-speaking-around-town',
      title: 'Practise finding and buying',
      skill: 'Speaking',
      duration: 14,
      intro:
        'Speak aloud on your own or with a partner. These activities are for practice and are not graded.',
      explanation: [
        {
          heading: 'Ask about places',
          body: 'Use samahani to get someone’s attention. Practise the matching location words with each place.',
          examples: [
            { text: 'Samahani, duka liko wapi?', en: 'Excuse me, where is the shop?' },
            { text: 'Benki iko wapi?', en: 'Where is the bank?' },
            { text: 'Kituo cha basi kiko wapi?', en: 'Where is the bus stop?' },
          ],
        },
        {
          heading: 'Give simple directions',
          body: 'Use karibu na to name a nearby landmark. Point as you say kushoto and kulia, then practise a two-step route with kisha, “then.”',
          examples: [
            { text: 'Duka liko karibu na shule.', en: 'The shop is near the school.' },
            {
              text: 'Nenda moja kwa moja, kisha geuka kushoto.',
              en: 'Go straight ahead, then turn left.',
            },
            { text: 'Geuka kulia.', en: 'Turn right.' },
          ],
        },
        {
          heading: 'Ask and request',
          body: 'Practise asking the price, hearing an imaginary amount, and requesting the item politely. The numbers are for practice, not actual prices.',
          examples: [
            { text: 'Mkate ni bei gani?', en: 'How much is the bread?' },
            { text: 'Ni shilingi kumi.', en: 'It is ten shillings.' },
            { text: 'Naomba mkate, tafadhali.', en: 'May I have bread, please?' },
            { text: 'Asante.', en: 'Thank you.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-5-speaking-places',
          type: 'continue',
          prompt:
            'Say the questions for the shop, bank, and bus stop aloud. Notice liko, iko, and kiko. Repeat them once more without reading.',
        },
        {
          id: 'unit-5-speaking-directions',
          type: 'continue',
          prompt:
            'Point left and say “Geuka kushoto.” Point right and say “Geuka kulia.” Then say “Nenda moja kwa moja, kisha geuka kulia.”',
        },
        {
          id: 'unit-5-speaking-near',
          type: 'continue',
          prompt:
            'Imagine a shop near a school. Ask where the shop is, then answer “Duka liko karibu na shule.” Say thank you.',
        },
        {
          id: 'unit-5-speaking-role-play',
          type: 'continue',
          prompt:
            'Act out both sides of a shop exchange: ask the price of bread, answer with ten imaginary shillings, request bread politely, and say thank you. Repeat with one banana and five shillings.',
        },
      ],
    },
  ],
  summary: {
    title: 'Review: around town',
    points: [
      'Duka is a shop, soko a market, benki a bank, shule a school, hospitali a hospital, and kituo cha basi a bus stop or station.',
      'Start politely with samahani. Ask “Duka liko wapi?”, “Benki iko wapi?” or “Kituo cha basi kiko wapi?”',
      'Karibu na means “near” a named place: “Duka liko karibu na shule” means the shop is near the school.',
      'Kushoto means left, kulia right, and moja kwa moja straight ahead. Geuka means turn and nenda means go.',
      'Kisha means “then”: “Nenda moja kwa moja, kisha geuka kulia” means go straight, then turn right.',
      'Ask “Mkate ni bei gani?” for the price of bread. “Ni shilingi kumi” is ten shillings; tano is five.',
      'Use naomba and tafadhali to request an item, and asante to say thank you. The unit’s small prices are imaginary.',
    ],
  },
  exam: {
    id: 'unit-5-exam',
    title: 'Unit 5 review',
    exercises: [
      {
        id: 'unit-5-exam-market',
        type: 'choice',
        prompt: 'Which Swahili word means “market”?',
        options: ['soko', 'duka', 'benki', 'shule'],
        answer: 'soko',
        explanation: 'Soko means market; duka is a shop, benki a bank, and shule a school.',
      },
      {
        id: 'unit-5-exam-stop-question',
        type: 'choice',
        prompt: 'How do you ask “Where is the bus stop?”',
        options: [
          'Kituo cha basi kiko wapi?',
          'Kituo cha basi liko wapi?',
          'Benki iko wapi?',
          'Duka liko wapi?',
        ],
        answer: 'Kituo cha basi kiko wapi?',
        explanation: 'Kituo cha basi is a bus stop, kiko agrees with kituo, and wapi means where.',
      },
      {
        id: 'unit-5-exam-bank-question',
        type: 'text',
        prompt: 'Complete “Benki ___ wapi?” to ask “Where is the bank?” Write one word.',
        answer: ['iko'],
        explanation: 'Benki takes iko in this location question: “Benki iko wapi?”',
      },
      {
        id: 'unit-5-exam-near',
        type: 'boolean',
        prompt: '“Duka liko karibu na shule” means the shop is near the school.',
        answer: true,
        explanation: 'Duka is shop, karibu na means near, and shule is school.',
      },
      {
        id: 'unit-5-exam-left',
        type: 'choice',
        prompt: 'Which instruction means “Turn left”?',
        options: ['Geuka kushoto.', 'Geuka kulia.', 'Nenda moja kwa moja.', 'Benki iko wapi?'],
        answer: 'Geuka kushoto.',
        explanation: 'Geuka means turn and kushoto means left; kulia means right.',
      },
      {
        id: 'unit-5-exam-route',
        type: 'choice',
        prompt: 'What does “Nenda moja kwa moja, kisha geuka kulia” mean?',
        options: [
          'Go straight, then turn right.',
          'Go straight, then turn left.',
          'Turn right, then go straight.',
          'Turn left, then go straight.',
        ],
        answer: 'Go straight, then turn right.',
        explanation:
          'Nenda moja kwa moja means go straight; kisha is then and geuka kulia is turn right.',
      },
      {
        id: 'unit-5-exam-price-question',
        type: 'choice',
        prompt: 'What does “Mkate ni bei gani?” ask?',
        options: [
          'How much is the bread?',
          'Where is the bread?',
          'How much is the banana?',
          'Where is the shop?',
        ],
        answer: 'How much is the bread?',
        explanation: 'Mkate means bread and “ni bei gani?” asks the price.',
      },
      {
        id: 'unit-5-exam-price-number',
        type: 'text',
        prompt: 'A seller says “Ni shilingi tano.” How many shillings? Write the number in digits.',
        answer: ['5'],
        explanation: 'Tano means five, so shilingi tano is five shillings.',
      },
      {
        id: 'unit-5-exam-request',
        type: 'choice',
        prompt: 'Which phrase politely requests bread?',
        options: [
          'Naomba mkate, tafadhali.',
          'Mkate ni bei gani?',
          'Duka liko wapi?',
          'Geuka kushoto.',
        ],
        answer: 'Naomba mkate, tafadhali.',
        explanation: 'Naomba makes a request, mkate is bread, and tafadhali means please.',
      },
      {
        id: 'unit-5-exam-thanks',
        type: 'boolean',
        prompt: '“Asante” is a way to say thank you after receiving help.',
        answer: true,
        explanation: 'Asante means “thank you.”',
      },
    ],
  },
};
