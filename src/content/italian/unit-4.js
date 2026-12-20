export const italianUnit4 = {
  id: 'it-unit-4',
  title: 'Al bar',
  subtitle: 'Food, drinks and polite orders',
  overview:
    'Order at an Italian café, read a simple menu, discuss what you like and ask for the bill. Practice indefinite articles, quantities and prices in euros.',
  lessons: [
    {
      id: 'it-unit-4-vocabulary',
      title: 'At the café',
      skill: 'Vocabulary',
      duration: 16,
      intro: 'Learn a few café essentials and how to ask politely for one item or several.',
      explanation: [
        {
          heading: 'Food and drink',
          body: 'In Italy, un bar is often a café. Un caffè usually means an espresso; a cappuccino is coffee with milk. Here are a few things you might order.',
          examples: [
            { text: 'un caffè / un cappuccino', en: 'an espresso / a cappuccino' },
            { text: 'un panino / un cornetto', en: 'a sandwich / a croissant' },
            { text: 'una spremuta / un’acqua', en: 'a fresh juice / a water' },
            { text: 'il tè / i biscotti', en: 'tea / biscuits' },
          ],
        },
        {
          heading: 'Choose an indefinite article',
          body: 'The singular indefinite article means “a” or “an.” Use un before masculine nouns beginning with an ordinary consonant or a vowel, and uno before masculine nouns beginning with z or s followed by another consonant. Use una before a feminine noun beginning with a consonant, and un’ before a feminine noun beginning with a vowel. The apostrophe distinguishes feminine un’ from masculine un.',
          examples: [
            { text: 'un panino / un espresso', en: 'a sandwich / an espresso — masculine' },
            { text: 'uno spuntino', en: 'a snack — masculine, s plus consonant' },
            {
              text: 'uno zucchero',
              en: 'one sugar (for example, a packet) — masculine, beginning with z',
            },
            {
              text: 'una spremuta / un’aranciata',
              en: 'a fresh juice / an orange drink — feminine',
            },
          ],
        },
        {
          heading: 'Ask politely',
          body: 'Vorrei means “I would like.” Follow it with what you want and add per favore, “please.” Due means two; use plural nouns after it. A polite reply of grazie means “thank you.”',
          examples: [
            { text: 'Vorrei un caffè, per favore.', en: 'I would like an espresso, please.' },
            { text: 'Vorrei due panini, per favore.', en: 'I would like two sandwiches, please.' },
            { text: 'Grazie!', en: 'Thank you!' },
          ],
        },
        {
          heading: 'Say what you like',
          body: 'Mi piace means “I like” when the thing liked is singular; mi piacciono is used when the things liked are plural. The verb agrees with the thing or things liked, not with mi (“to me”). Put non before mi to say you do not like something.',
          examples: [
            { text: 'Mi piace il tè.', en: 'I like tea.' },
            { text: 'Mi piacciono i biscotti.', en: 'I like biscuits.' },
            { text: 'Non mi piace il caffè.', en: 'I do not like coffee.' },
          ],
        },
        {
          heading: 'Specify a need',
          body: 'Con means “with” and senza means “without.” For an allergy, state it explicitly rather than relying only on a preference; check ingredients with staff before eating.',
          examples: [
            { text: 'un tè con latte', en: 'a tea with milk' },
            { text: 'un caffè senza zucchero', en: 'an espresso without sugar' },
            {
              text: 'Sono allergico al latte. / Sono allergica al latte.',
              en: 'I am allergic to milk. (masculine / feminine speaker)',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-4-vocab-espresso',
          type: 'choice',
          prompt: 'What does un caffè usually mean at an Italian bar?',
          options: ['An espresso', 'A sandwich', 'A glass of milk', 'A biscuit'],
          answer: 'An espresso',
          explanation: 'Un caffè usually means an espresso.',
        },
        {
          id: 'it-unit-4-vocab-uno',
          type: 'choice',
          prompt: 'Choose the correct article for spuntino, a masculine noun.',
          options: ['uno', 'un', 'una', 'un’'],
          answer: 'uno',
          explanation: 'Use uno before a masculine noun beginning with s plus another consonant.',
        },
        {
          id: 'it-unit-4-vocab-water',
          type: 'choice',
          prompt: 'Which means “a water” and uses the correct article?',
          options: ['un’acqua', 'una acqua', 'uno acqua', 'un acqua'],
          answer: 'un’acqua',
          explanation: 'Acqua is feminine and begins with a vowel, so una becomes un’.',
        },
        {
          id: 'it-unit-4-vocab-like',
          type: 'choice',
          prompt: 'How do you say “I like biscuits”?',
          options: [
            'Mi piacciono i biscotti.',
            'Mi piace i biscotti.',
            'Mi piacciono il tè.',
            'Vorrei un biscotto.',
          ],
          answer: 'Mi piacciono i biscotti.',
          explanation: 'Biscotti is plural, so use mi piacciono.',
        },
        {
          id: 'it-unit-4-vocab-without',
          type: 'boolean',
          prompt: 'Un caffè senza zucchero is an espresso without sugar.',
          answer: true,
          explanation: 'Senza means “without” and zucchero means “sugar.”',
        },
        {
          id: 'it-unit-4-vocab-order',
          type: 'text',
          prompt: 'Complete “I would like an espresso”: ___ un caffè. Type the Italian word.',
          answer: ['vorrei'],
          explanation: 'Vorrei means “I would like.”',
        },
      ],
    },
    {
      id: 'it-unit-4-reading',
      title: 'Read a menu and pay',
      skill: 'Reading',
      duration: 14,
      intro: 'Read a short café menu, understand prices and follow an order through to the bill.',
      explanation: [
        {
          heading: 'A small menu',
          body: 'Il menu means “the menu.” These are prices for one item. Italian prices commonly use a comma between euros and cents: 1,50 € is one euro and fifty cents, not one and a half cents.',
          examples: [
            { text: 'il menu', en: 'the menu' },
            { text: 'Caffè — 1,50 €', en: 'Espresso — €1.50' },
            { text: 'Cappuccino — 2,00 €', en: 'Cappuccino — €2.00' },
            { text: 'Panino — 4,00 €', en: 'Sandwich — €4.00' },
            { text: 'Acqua — 1,00 €', en: 'Water — €1.00' },
          ],
        },
        {
          heading: 'Ask the price',
          body: 'Quanto costa? means “How much does it cost?” Costa means “It costs.” Euro stays euro after a number, including a plural number. In prices, e cinquanta means “and fifty cents.”',
          examples: [
            { text: 'Quanto costa il caffè?', en: 'How much does the espresso cost?' },
            {
              text: 'Costa un euro e cinquanta.',
              en: 'It costs one euro and fifty cents (€1.50).',
            },
            { text: 'Costa quattro euro.', en: 'It costs four euros (€4.00).' },
          ],
        },
        {
          heading: 'Read an order',
          body: 'A customer orders from the menu above. E means “and”; the two items together cost 5,50 €. The server asks if the customer wants anything else; the customer says no.',
          examples: [
            {
              text: 'Cliente: Vorrei un caffè e un panino, per favore.',
              en: 'Customer: I would like an espresso and a sandwich, please.',
            },
            { text: 'Cameriere: Altro?', en: 'Server: Anything else?' },
            { text: 'Cliente: No, grazie.', en: 'Customer: No, thank you.' },
          ],
        },
        {
          heading: 'Ask for the bill',
          body: 'Il conto means “the bill.” Ask for it politely with Il conto, per favore. Ecco means “here is” in the server’s reply.',
          examples: [
            { text: 'Il conto, per favore.', en: 'The bill, please.' },
            {
              text: 'Ecco, cinque euro e cinquanta.',
              en: 'Here you are: five euros and fifty cents.',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-4-reading-price',
          type: 'choice',
          prompt: 'In the menu, how much is a cappuccino?',
          options: ['2,00 €', '1,00 €', '1,50 €', '4,00 €'],
          answer: '2,00 €',
          explanation: 'The menu lists cappuccino at 2,00 €.',
        },
        {
          id: 'it-unit-4-reading-comma',
          type: 'choice',
          prompt: 'What does 1,50 € mean on the menu?',
          options: [
            'One euro and fifty cents',
            'Fifteen euros',
            'One cent and fifty euros',
            'Fifty euros',
          ],
          answer: 'One euro and fifty cents',
          explanation: 'The comma separates euros from cents: 1,50 € is €1.50.',
        },
        {
          id: 'it-unit-4-reading-order',
          type: 'choice',
          prompt: 'What does the customer order in the dialogue?',
          options: [
            'An espresso and a sandwich',
            'A cappuccino and water',
            'Two sandwiches',
            'An espresso and a cappuccino',
          ],
          answer: 'An espresso and a sandwich',
          explanation: 'Un caffè e un panino means an espresso and a sandwich.',
        },
        {
          id: 'it-unit-4-reading-total',
          type: 'choice',
          prompt: 'Using the menu prices, what is the total for a caffè and a panino?',
          options: ['5,50 €', '4,50 €', '5,00 €', '6,00 €'],
          answer: '5,50 €',
          explanation: '1,50 € plus 4,00 € is 5,50 €.',
        },
        {
          id: 'it-unit-4-reading-altro',
          type: 'boolean',
          prompt: 'In the dialogue, the customer asks for something else after Altro?',
          answer: false,
          explanation: 'The customer replies No, grazie: “No, thank you.”',
        },
        {
          id: 'it-unit-4-reading-bill',
          type: 'text',
          prompt: 'Complete “The bill, please”: Il ___, per favore.',
          answer: ['conto'],
          explanation: 'Il conto means “the bill.”',
        },
      ],
    },
    {
      id: 'it-unit-4-listening',
      title: 'Listen to an order',
      skill: 'Listening',
      duration: 13,
      intro:
        'Listen to a customer ordering at a café. Replay the audio if available, or use the transcript.',
      explanation: [
        {
          heading: 'Listen for the order',
          body: 'The customer asks for a cappuccino and two croissants: un cappuccino e due cornetti. Altro da bere? asks whether the customer would like anything else to drink; here the customer then asks for water.',
          examples: [
            { text: 'due cornetti', en: 'two croissants' },
            { text: 'Altro da bere?', en: 'Anything else to drink?' },
            { text: 'un’acqua', en: 'a water' },
          ],
        },
        {
          heading: 'Still or sparkling?',
          body: 'Naturale means still and frizzante means sparkling. In this conversation the server offers the two water choices, and the customer chooses naturale.',
          examples: [
            { text: 'Naturale o frizzante?', en: 'Still or sparkling?' },
            { text: 'Naturale, grazie.', en: 'Still, thank you.' },
          ],
        },
        {
          heading: 'Listen for the price',
          body: 'The customer asks for the bill using Il conto, per favore. The server says sei euro, meaning six euros. Bene means “all right” here, and ecco means “here you are.”',
          examples: [
            { text: 'Bene.', en: 'All right.' },
            { text: 'Ecco, sei euro.', en: 'Here you are: six euros.' },
          ],
        },
        {
          heading: 'A polite exchange',
          body: 'The conversation starts with buongiorno, “hello” during the day, and ends with grazie, “thank you.” Vorrei and per favore make the order polite.',
          examples: [
            { text: 'Buongiorno!', en: 'Hello! / Good morning!' },
            { text: 'Vorrei un cappuccino, per favore.', en: 'I would like a cappuccino, please.' },
          ],
        },
      ],
      audio: {
        text: 'Cliente: Buongiorno! Vorrei un cappuccino e due cornetti, per favore. Cameriere: Altro da bere? Cliente: Un’acqua, per favore. Cameriere: Naturale o frizzante? Cliente: Naturale, grazie. Cameriere: Bene. Cliente: Il conto, per favore. Cameriere: Ecco, sei euro. Cliente: Grazie!',
        translation:
          'Customer: Hello! I would like a cappuccino and two croissants, please. Server: Anything else to drink? Customer: A water, please. Server: Still or sparkling? Customer: Still, thank you. Server: All right. Customer: The bill, please. Server: Here you are: six euros. Customer: Thank you!',
      },
      exercises: [
        {
          id: 'it-unit-4-listening-coffee',
          type: 'choice',
          prompt: 'Which coffee drink does the customer order?',
          options: ['A cappuccino', 'An espresso', 'A tea', 'An orange drink'],
          answer: 'A cappuccino',
          explanation: 'The customer says Vorrei un cappuccino.',
        },
        {
          id: 'it-unit-4-listening-cornetti',
          type: 'choice',
          prompt: 'How many cornetti does the customer order?',
          options: ['Two', 'One', 'Three', 'Six'],
          answer: 'Two',
          explanation: 'Due cornetti means two croissants.',
        },
        {
          id: 'it-unit-4-listening-water',
          type: 'choice',
          prompt: 'Which kind of water does the customer choose?',
          options: ['Still', 'Sparkling', 'Both', 'Neither'],
          answer: 'Still',
          explanation: 'Naturale means still; frizzante means sparkling.',
        },
        {
          id: 'it-unit-4-listening-bill',
          type: 'boolean',
          prompt: 'The customer asks for the bill.',
          answer: true,
          explanation: 'Il conto, per favore means “The bill, please.”',
        },
        {
          id: 'it-unit-4-listening-total',
          type: 'choice',
          prompt: 'What total does the server say?',
          options: ['Six euros', 'Two euros', 'Five euros', 'Seven euros'],
          answer: 'Six euros',
          explanation: 'Sei euro means six euros.',
        },
        {
          id: 'it-unit-4-listening-please',
          type: 'text',
          prompt: 'Complete the polite phrase heard in the order: per ___.',
          answer: ['favore'],
          explanation: 'Per favore means “please.”',
        },
      ],
    },
    {
      id: 'it-unit-4-speaking',
      title: 'Order aloud',
      skill: 'Speaking',
      duration: 12,
      intro:
        'Practice aloud at your own pace. These activities are self-reported, not automatically marked.',
      explanation: [
        {
          heading: 'Build your order',
          body: 'Begin with buongiorno, then use vorrei plus an item. Add per favore and grazie. Try choosing an article that matches the noun.',
          examples: [
            {
              text: 'Buongiorno, vorrei un panino, per favore.',
              en: 'Hello, I would like a sandwich, please.',
            },
            { text: 'Vorrei una spremuta, grazie.', en: 'I would like a fresh juice, thank you.' },
          ],
        },
        {
          heading: 'Ask and answer',
          body: 'Practice both parts of a price exchange and ask for the bill. You can use the prices from the reading menu.',
          examples: [
            { text: 'Quanto costa il panino?', en: 'How much does the sandwich cost?' },
            { text: 'Costa quattro euro.', en: 'It costs four euros.' },
            { text: 'Il conto, per favore.', en: 'The bill, please.' },
          ],
        },
        {
          heading: 'Share preferences and needs',
          body: 'Use mi piace for a singular thing and mi piacciono for plural things. Use senza to ask for an item without something. If you have an allergy, say so explicitly and check ingredients with staff.',
          examples: [
            { text: 'Mi piace il cappuccino.', en: 'I like cappuccino.' },
            { text: 'Mi piacciono i cornetti.', en: 'I like croissants.' },
            { text: 'Un tè senza latte, per favore.', en: 'A tea without milk, please.' },
            {
              text: 'Sono allergico al latte. / Sono allergica al latte.',
              en: 'I am allergic to milk. (masculine / feminine speaker)',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-4-speaking-order',
          type: 'continue',
          prompt: 'Greet the server and politely order an espresso and a sandwich aloud.',
        },
        {
          id: 'it-unit-4-speaking-articles',
          type: 'continue',
          prompt:
            'Say un espresso, uno spuntino, una spremuta and un’acqua aloud. Notice each article.',
        },
        {
          id: 'it-unit-4-speaking-water',
          type: 'continue',
          prompt: 'Ask for water, then answer Naturale o frizzante? with your choice and grazie.',
        },
        {
          id: 'it-unit-4-speaking-likes',
          type: 'continue',
          prompt:
            'Say one thing you like using mi piace and several things you like using mi piacciono.',
        },
        {
          id: 'it-unit-4-speaking-price',
          type: 'continue',
          prompt: 'Ask the price of the panino, answer with its menu price, and ask for the bill.',
        },
        {
          id: 'it-unit-4-speaking-need',
          type: 'continue',
          prompt:
            'Order a drink without an ingredient using senza. If relevant, practice stating an allergy explicitly.',
        },
      ],
    },
    {
      id: 'it-unit-4-writing',
      title: 'Write a café exchange',
      skill: 'Writing',
      duration: 12,
      intro:
        'Write on paper or in your own notes. Compare your work with the models; Continue is self-reported.',
      explanation: [
        {
          heading: 'Write a polite order',
          body: 'Use Vorrei with the item and per favore. Join two items with e. Keep the apostrophe in un’acqua, but do not add one to masculine un espresso.',
          examples: [
            {
              text: 'Vorrei un espresso e un’acqua, per favore.',
              en: 'I would like an espresso and a water, please.',
            },
            { text: 'Vorrei due panini, grazie.', en: 'I would like two sandwiches, thank you.' },
          ],
        },
        {
          heading: 'Write what you like',
          body: 'Choose piace or piacciono to agree with the thing or things you like. Put non before mi if you do not like them.',
          examples: [
            { text: 'Mi piace il tè.', en: 'I like tea.' },
            { text: 'Non mi piacciono i biscotti.', en: 'I do not like biscuits.' },
          ],
        },
        {
          heading: 'Write prices and a request',
          body: 'Use the comma in a written euro price, or write the amount in words. Finish your exchange by asking for the bill. Con and senza let you describe what you want with or without an ingredient.',
          examples: [
            { text: 'Costa 1,50 €.', en: 'It costs €1.50.' },
            { text: 'Costa un euro e cinquanta.', en: 'It costs one euro and fifty cents.' },
            {
              text: 'Un cappuccino senza zucchero, per favore.',
              en: 'A cappuccino without sugar, please.',
            },
            { text: 'Il conto, per favore.', en: 'The bill, please.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-4-writing-order',
          type: 'continue',
          prompt:
            'Write a greeting and a polite order for an espresso and a water. Check both articles.',
        },
        {
          id: 'it-unit-4-writing-quantity',
          type: 'continue',
          prompt: 'Write an order for two sandwiches. Check the plural form panini.',
        },
        {
          id: 'it-unit-4-writing-likes',
          type: 'continue',
          prompt:
            'Write one sentence about a singular thing you like and one about plural things you do not like.',
        },
        {
          id: 'it-unit-4-writing-price',
          type: 'continue',
          prompt: 'Write the price of the reading menu’s espresso as digits and in Italian words.',
        },
        {
          id: 'it-unit-4-writing-dialogue',
          type: 'continue',
          prompt:
            'Write a short customer–server exchange: order a drink without sugar, ask its price and request the bill.',
        },
      ],
    },
  ],
  summary: {
    title: 'Your café toolkit',
    points: [
      'Vorrei un caffè, per favore means “I would like an espresso, please”; grazie means “thank you.”',
      'Use un before masculine ordinary consonants or vowels (un panino, un espresso); use uno before masculine z or s plus consonant (uno zucchero, uno spuntino).',
      'Use una before a feminine consonant (una spremuta) and un’ before a feminine vowel (un’acqua).',
      'Mi piace agrees with a singular thing; mi piacciono agrees with plural things. Put non before mi for a negative.',
      'Con means “with” and senza means “without.” State an allergy explicitly and check ingredients with staff.',
      'Quanto costa? asks the price; 1,50 € is un euro e cinquanta. Euro does not change after a number.',
      'Naturale means still and frizzante means sparkling. Ask for the bill with Il conto, per favore.',
    ],
  },
  exam: {
    id: 'it-unit-4-exam',
    title: 'At the café check-in',
    exercises: [
      {
        id: 'it-unit-4-exam-order',
        type: 'choice',
        prompt: 'Which is a polite way to order an espresso?',
        options: [
          'Vorrei un caffè, per favore.',
          'Mi piacciono i biscotti.',
          'Il conto, per favore.',
          'Quanto costa il panino?',
        ],
        answer: 'Vorrei un caffè, per favore.',
        explanation: 'Vorrei un caffè, per favore means “I would like an espresso, please.”',
      },
      {
        id: 'it-unit-4-exam-masculine-vowel',
        type: 'choice',
        prompt: 'Choose the correct form for the masculine noun espresso.',
        options: ['un espresso', 'un’espresso', 'uno espresso', 'una espresso'],
        answer: 'un espresso',
        explanation: 'Use un without an apostrophe before a masculine noun beginning with a vowel.',
      },
      {
        id: 'it-unit-4-exam-uno',
        type: 'choice',
        prompt: 'Which article completes ___ zucchero?',
        options: ['uno', 'un', 'una', 'un’'],
        answer: 'uno',
        explanation: 'Zucchero is masculine and begins with z, so use uno.',
      },
      {
        id: 'it-unit-4-exam-feminine',
        type: 'choice',
        prompt: 'Which pair uses both feminine articles correctly?',
        options: [
          'una spremuta, un’acqua',
          'un spremuta, una acqua',
          'uno spremuta, un acqua',
          'un’ spremuta, uno acqua',
        ],
        answer: 'una spremuta, un’acqua',
        explanation: 'Use una before a feminine consonant and un’ before a feminine vowel.',
      },
      {
        id: 'it-unit-4-exam-likes',
        type: 'choice',
        prompt: 'Complete: Mi ___ i biscotti.',
        options: ['piacciono', 'piace', 'vorrei', 'costa'],
        answer: 'piacciono',
        explanation: 'I biscotti is plural, so the verb is piacciono.',
      },
      {
        id: 'it-unit-4-exam-singular',
        type: 'boolean',
        prompt: 'Mi piace il tè means “I like tea.”',
        answer: true,
        explanation: 'Il tè is singular, so use mi piace.',
      },
      {
        id: 'it-unit-4-exam-without',
        type: 'choice',
        prompt: 'What does un caffè senza zucchero mean?',
        options: [
          'An espresso without sugar',
          'An espresso with sugar',
          'A tea without milk',
          'Two coffees',
        ],
        answer: 'An espresso without sugar',
        explanation: 'Senza means “without” and zucchero means “sugar.”',
      },
      {
        id: 'it-unit-4-exam-water',
        type: 'choice',
        prompt: 'Which word means sparkling water rather than still water?',
        options: ['frizzante', 'naturale', 'senza', 'altro'],
        answer: 'frizzante',
        explanation: 'Frizzante means sparkling; naturale means still.',
      },
      {
        id: 'it-unit-4-exam-price',
        type: 'choice',
        prompt: 'A caffè costs 1,50 € and a panino costs 4,00 €. How much are they together?',
        options: ['5,50 €', '4,50 €', '5,00 €', '6,00 €'],
        answer: '5,50 €',
        explanation: 'One euro fifty plus four euros is five euros fifty.',
      },
      {
        id: 'it-unit-4-exam-bill',
        type: 'text',
        prompt: 'Complete the request for the bill: Il ___, per favore.',
        answer: ['conto'],
        explanation: 'Il conto, per favore means “The bill, please.”',
      },
    ],
  },
};
