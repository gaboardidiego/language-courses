export const italianUnit2 = {
  id: 'it-unit-2',
  title: 'People and things',
  subtitle: 'Family, everyday objects and age',
  overview:
    'Meet family members and everyday objects, count from zero to twenty, and describe age and possessions. Learn common noun endings, definite articles and a few agreeing adjectives.',
  lessons: [
    {
      id: 'it-unit-2-vocabulary',
      title: 'Family, objects and numbers',
      skill: 'Vocabulary',
      duration: 20,
      intro:
        'Learn useful nouns with their articles, then use avere to say what people have and how old they are.',
      explanation: [
        {
          heading: 'People and things',
          body: 'Learn each noun with its article and meaning. Il and lo are masculine, while la is feminine; l’ can stand for either gender. The article here means “the.”',
          examples: [
            { text: 'il padre; la madre', en: 'the father; the mother' },
            { text: 'il fratello; la sorella', en: 'the brother; the sister' },
            { text: 'lo zio; l’amica', en: 'the uncle; the female friend' },
            { text: 'il libro; la penna', en: 'the book; the pen' },
            { text: 'lo zaino; l’ombrello', en: 'the backpack; the umbrella' },
          ],
        },
        {
          heading: 'Common noun endings',
          body: 'Many masculine nouns end in -o and change to -i in the plural; many feminine nouns end in -a and change to -e. Nouns ending in -e can be masculine or feminine and often change to -i. These are common patterns, not rules for every noun.',
          examples: [
            { text: 'il libro → i libri', en: 'the book → the books' },
            { text: 'la penna → le penne', en: 'the pen → the pens' },
            { text: 'il padre → i padri', en: 'the father → the fathers' },
            { text: 'la madre → le madri', en: 'the mother → the mothers' },
          ],
        },
        {
          heading: 'Choosing the definite article',
          body: 'For masculine singular nouns use il before most consonants, lo before z or s followed by another consonant, and l’ before a vowel. Their plurals use i before most consonants and gli before z, s plus consonant, or a vowel. For feminine nouns use la before a consonant and l’ before a vowel; use le in the plural. Amica becomes amiche in the plural: the h keeps the hard c sound. These are the patterns practiced here, not a complete list of article rules.',
          examples: [
            { text: 'il libro → i libri', en: 'the book → the books' },
            { text: 'lo zaino → gli zaini', en: 'the backpack → the backpacks' },
            { text: 'lo studente → gli studenti', en: 'the male student → the male students' },
            { text: 'l’ombrello → gli ombrelli', en: 'the umbrella → the umbrellas' },
            { text: 'la penna → le penne', en: 'the pen → the pens' },
            { text: 'l’amica → le amiche', en: 'the female friend → the female friends' },
          ],
        },
        {
          heading: 'Numbers from zero to twenty',
          body: 'Practice these numbers in short groups. Anno means “year”; its plural is anni. You will need the plural to give ages above one.',
          examples: [
            { text: 'zero, uno, due, tre, quattro', en: '0, 1, 2, 3, 4' },
            { text: 'cinque, sei, sette, otto, nove', en: '5, 6, 7, 8, 9' },
            { text: 'dieci, undici, dodici, tredici, quattordici', en: '10, 11, 12, 13, 14' },
            {
              text: 'quindici, sedici, diciassette, diciotto, diciannove, venti',
              en: '15, 16, 17, 18, 19, 20',
            },
          ],
        },
        {
          heading: 'Avere: to have',
          body: 'The present forms of avere are ho, hai, ha, abbiamo, avete and hanno. The written h in ho, hai, ha and hanno is silent. Subject pronouns are often omitted because the verb form gives a clue to the person.',
          examples: [
            { text: 'io ho; tu hai; lui/lei ha', en: 'I have; you have; he/she has' },
            { text: 'noi abbiamo; voi avete; loro hanno', en: 'we have; you all have; they have' },
            { text: 'Ho due libri.', en: 'I have two books.' },
            { text: 'La sorella ha tre penne.', en: 'The sister has three pens.' },
          ],
        },
        {
          heading: 'Age and descriptions',
          body: 'Italian uses avere for age: Ho venti anni literally says “I have twenty years.” To ask a person informally, say Quanti anni hai? Colours and other adjectives often follow the noun. Nero and rosso change with the noun: -o/-i masculine, -a/-e feminine. Blu stays the same. Alto (“tall”) follows the same pattern as nero.',
          examples: [
            { text: 'Quanti anni hai? Ho venti anni.', en: 'How old are you? I am twenty.' },
            {
              text: 'lo zaino nero; gli zaini neri',
              en: 'the black backpack; the black backpacks',
            },
            { text: 'la penna rossa; le penne rosse', en: 'the red pen; the red pens' },
            { text: 'il libro blu; i libri blu', en: 'the blue book; the blue books' },
            { text: 'il fratello alto; la sorella alta', en: 'the tall brother; the tall sister' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-2-vocabulary-family',
          type: 'choice',
          prompt: 'Which phrase means “the sister”?',
          options: ['la sorella', 'il fratello', 'la madre', 'lo zio'],
          answer: 'la sorella',
          explanation: 'La sorella means “the sister”; il fratello is “the brother.”',
        },
        {
          id: 'it-unit-2-vocabulary-zaino',
          type: 'choice',
          prompt: 'Choose “the backpacks.”',
          options: ['gli zaini', 'i zaini', 'le zaini', 'lo zaini'],
          answer: 'gli zaini',
          explanation: 'Zaino begins with z, so its masculine plural takes gli: gli zaini.',
        },
        {
          id: 'it-unit-2-vocabulary-madre',
          type: 'text',
          prompt: 'Complete the plural: la madre → le _____. Type the noun only.',
          answer: ['madri'],
          explanation: 'The feminine noun madre ends in -e and has the plural madri.',
        },
        {
          id: 'it-unit-2-vocabulary-number',
          type: 'choice',
          prompt: 'Which number is diciassette?',
          options: ['17', '16', '18', '20'],
          answer: '17',
          explanation: 'Diciassette is seventeen; sedici is sixteen and diciotto is eighteen.',
        },
        {
          id: 'it-unit-2-vocabulary-age',
          type: 'choice',
          prompt: 'How do you say “I am twelve years old”?',
          options: ['Ho dodici anni.', 'Sono dodici anni.', 'Hai dodici anni.', 'Ho due anni.'],
          answer: 'Ho dodici anni.',
          explanation: 'Use ho, a form of avere, with dodici anni to give your age.',
        },
        {
          id: 'it-unit-2-vocabulary-colour',
          type: 'choice',
          prompt: 'Choose “the red pens.”',
          options: ['le penne rosse', 'le penne rossi', 'la penna rossa', 'i libri rossi'],
          answer: 'le penne rosse',
          explanation: 'Penne is feminine plural, so rossa becomes rosse.',
        },
      ],
    },
    {
      id: 'it-unit-2-reading',
      title: 'Read about Luca’s family',
      skill: 'Reading',
      duration: 15,
      intro: 'Read Luca’s short introduction, then find his family members, ages and objects.',
      explanation: [
        {
          heading: 'Luca’s introduction',
          body: 'Read the whole passage once, then return to the numbers and the articles.',
          examples: [
            {
              text: 'Mi chiamo Luca. Ho dodici anni. Nella mia famiglia siamo in quattro: mamma Anna, papà Marco, mia sorella Sara e io. Sara ha dieci anni. Io ho due libri blu. Sara ha tre penne rosse. Lo zaino nero è di Sara.',
              en: 'My name is Luca. I am twelve years old. There are four of us in my family: Mum Anna, Dad Marco, my sister Sara and me. Sara is ten. I have two blue books. Sara has three red pens. The black backpack belongs to Sara.',
            },
          ],
        },
        {
          heading: 'Useful family phrases',
          body: 'Nella mia famiglia siamo in quattro means “there are four of us in my family.” Mia sorella means “my sister.” Mamma and papà are familiar words for mum and dad. È di Sara means “belongs to Sara” or “is Sara’s.” Learn these as useful phrases for now.',
          examples: [
            {
              text: 'Nella mia famiglia siamo in quattro.',
              en: 'There are four of us in my family.',
            },
            { text: 'mia sorella Sara', en: 'my sister Sara' },
            { text: 'Lo zaino è di Sara.', en: 'The backpack belongs to Sara.' },
          ],
        },
        {
          heading: 'Follow the verb and number',
          body: 'Ho goes with Luca, the speaker; ha goes with Sara. Dodici is twelve, dieci is ten, due is two and tre is three. The objects also tell you about endings: libri is the plural of libro, and penne is the plural of penna.',
          examples: [
            { text: 'Ho dodici anni.', en: 'I am twelve.' },
            { text: 'Sara ha dieci anni.', en: 'Sara is ten.' },
            { text: 'due libri; tre penne', en: 'two books; three pens' },
          ],
        },
        {
          heading: 'Notice the colours',
          body: 'Blu stays unchanged in libri blu. Rosse agrees with feminine plural penne; nero agrees with masculine singular zaino. Lo is used with zaino because it begins with z.',
          examples: [
            { text: 'due libri blu', en: 'two blue books' },
            { text: 'tre penne rosse', en: 'three red pens' },
            { text: 'lo zaino nero', en: 'the black backpack' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-2-reading-luca-age',
          type: 'choice',
          prompt: 'How old is Luca?',
          options: ['Twelve', 'Ten', 'Four', 'Twenty'],
          answer: 'Twelve',
          explanation: 'Luca says Ho dodici anni: he is twelve.',
        },
        {
          id: 'it-unit-2-reading-family',
          type: 'choice',
          prompt: 'Who is Sara?',
          options: ['Luca’s sister', 'Luca’s mother', 'Luca’s friend', 'Luca’s uncle'],
          answer: 'Luca’s sister',
          explanation: 'Luca calls Sara mia sorella, “my sister.”',
        },
        {
          id: 'it-unit-2-reading-pens',
          type: 'choice',
          prompt: 'How many pens does Sara have?',
          options: ['Three', 'Two', 'Four', 'Ten'],
          answer: 'Three',
          explanation: 'Sara ha tre penne means “Sara has three pens.”',
        },
        {
          id: 'it-unit-2-reading-backpack',
          type: 'boolean',
          prompt: 'The black backpack belongs to Luca.',
          answer: false,
          explanation: 'Lo zaino nero è di Sara: the black backpack belongs to Sara.',
        },
        {
          id: 'it-unit-2-reading-blue',
          type: 'choice',
          prompt: 'Which objects are blue?',
          options: ['The books', 'The pens', 'The backpack', 'The umbrellas'],
          answer: 'The books',
          explanation: 'Due libri blu means “two blue books.”',
        },
      ],
    },
    {
      id: 'it-unit-2-listening',
      title: 'Listen to Giulia',
      skill: 'Listening',
      duration: 14,
      intro:
        'Listen to Giulia talk about herself, her brother and their things. Replay the audio if available; otherwise use the transcript.',
      explanation: [
        {
          heading: 'Listen for the people',
          body: 'Giulia introduces herself and her brother Paolo. Mio fratello is a useful phrase meaning “my brother.”',
          examples: [
            { text: 'Sono Giulia.', en: 'I am Giulia.' },
            { text: 'Mio fratello Paolo', en: 'my brother Paolo' },
          ],
        },
        {
          heading: 'Listen for ages and possessions',
          body: 'Sedici means sixteen and diciotto means eighteen. Ho refers to the speaker, Giulia; ha refers to Paolo. Due means two and tre means three.',
          examples: [
            { text: 'Ho sedici anni.', en: 'I am sixteen years old.' },
            { text: 'Paolo ha due zaini.', en: 'Paolo has two backpacks.' },
          ],
        },
        {
          heading: 'Listen for objects and colours',
          body: 'Gli zaini means “the backpacks,” and i libri means “the books.” Neri is the masculine plural of nero, black; blu, blue, stays unchanged. Ecco means “here are” in this scene.',
          examples: [
            { text: 'gli zaini neri', en: 'the black backpacks' },
            { text: 'i libri blu', en: 'the blue books' },
            { text: 'Ecco gli zaini!', en: 'Here are the backpacks!' },
          ],
        },
      ],
      audio: {
        text: 'Ciao, sono Giulia. Ho sedici anni. Mio fratello Paolo ha diciotto anni. Paolo ha due zaini neri. Io ho tre libri blu. Ecco gli zaini e i libri!',
        translation:
          'Hi, I am Giulia. I am sixteen years old. My brother Paolo is eighteen. Paolo has two black backpacks. I have three blue books. Here are the backpacks and the books!',
      },
      exercises: [
        {
          id: 'it-unit-2-listening-speaker',
          type: 'choice',
          prompt: 'Who is speaking?',
          options: ['Giulia', 'Paolo', 'Luca', 'Sara'],
          answer: 'Giulia',
          explanation: 'The speaker says Sono Giulia: “I am Giulia.”',
        },
        {
          id: 'it-unit-2-listening-age',
          type: 'choice',
          prompt: 'How old is Paolo?',
          options: ['Eighteen', 'Sixteen', 'Thirteen', 'Twenty'],
          answer: 'Eighteen',
          explanation: 'Paolo ha diciotto anni means “Paolo is eighteen.”',
        },
        {
          id: 'it-unit-2-listening-backpacks',
          type: 'choice',
          prompt: 'What does Paolo have?',
          options: ['Two black backpacks', 'Three blue books', 'Two red pens', 'One umbrella'],
          answer: 'Two black backpacks',
          explanation: 'Paolo ha due zaini neri: Paolo has two black backpacks.',
        },
        {
          id: 'it-unit-2-listening-books',
          type: 'boolean',
          prompt: 'Giulia has three blue books.',
          answer: true,
          explanation: 'Giulia says Io ho tre libri blu: “I have three blue books.”',
        },
        {
          id: 'it-unit-2-listening-article',
          type: 'choice',
          prompt: 'Which article do you hear before zaini in the final sentence?',
          options: ['gli', 'i', 'le', 'lo'],
          answer: 'gli',
          explanation: 'Giulia says gli zaini: masculine plural zaini begins with z.',
        },
      ],
    },
    {
      id: 'it-unit-2-speaking',
      title: 'Talk about people and things',
      skill: 'Speaking',
      duration: 12,
      intro:
        'Speak aloud at your own pace. These activities are self-reported, not automatically marked; invent details if you prefer.',
      explanation: [
        {
          heading: 'Ask and give an age',
          body: 'Ask an informal question with Quanti anni hai? Answer with ho plus a number and anni. Practice with an invented age if you prefer not to share your own.',
          examples: [
            { text: 'Quanti anni hai?', en: 'How old are you?' },
            { text: 'Ho diciannove anni.', en: 'I am nineteen years old.' },
          ],
        },
        {
          heading: 'Introduce someone',
          body: 'Use the useful phrases mia sorella and mio fratello to introduce a sister or brother. Use ha to give that person’s age, and alto or alta for a tall brother or sister.',
          examples: [
            { text: 'Mia sorella ha venti anni.', en: 'My sister is twenty.' },
            { text: 'Mio fratello è alto.', en: 'My brother is tall.' },
          ],
        },
        {
          heading: 'Name and describe objects',
          body: 'Say the noun together with its article. Then add a colour after the noun. Listen for the change from lo zaino nero to gli zaini neri; blu stays the same.',
          examples: [
            {
              text: 'lo zaino nero; gli zaini neri',
              en: 'the black backpack; the black backpacks',
            },
            { text: 'la penna rossa; le penne rosse', en: 'the red pen; the red pens' },
            { text: 'il libro blu; i libri blu', en: 'the blue book; the blue books' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-2-speaking-count',
          type: 'continue',
          prompt: 'Count aloud from zero to venti. Repeat any numbers you find difficult.',
        },
        {
          id: 'it-unit-2-speaking-age',
          type: 'continue',
          prompt:
            'Ask Quanti anni hai? and answer with ho and a real or invented age from two to twenty.',
        },
        {
          id: 'it-unit-2-speaking-family',
          type: 'continue',
          prompt: 'Introduce a real or invented brother or sister and give their age using ha.',
        },
        {
          id: 'it-unit-2-speaking-articles',
          type: 'continue',
          prompt: 'Say il libro/i libri, lo zaino/gli zaini and l’ombrello/gli ombrelli aloud.',
        },
        {
          id: 'it-unit-2-speaking-colours',
          type: 'continue',
          prompt:
            'Describe a pen, a backpack and a book using rossa, nero or blu. Change one phrase to the plural.',
        },
      ],
    },
    {
      id: 'it-unit-2-writing',
      title: 'Write a short introduction',
      skill: 'Writing',
      duration: 12,
      intro:
        'Write on paper or in your own notes. Continue marks each activity as self-reported; it does not check your writing.',
      explanation: [
        {
          heading: 'Start with yourself',
          body: 'Write a name and an age using Mi chiamo and Ho … anni. You may invent both.',
          examples: [
            {
              text: 'Mi chiamo Elena. Ho quindici anni.',
              en: 'My name is Elena. I am fifteen years old.',
            },
          ],
        },
        {
          heading: 'Add a family member',
          body: 'Use mia sorella or mio fratello with a name, then ha and an age. You can describe a tall person with alta for a sister or alto for a brother.',
          examples: [
            { text: 'Mia sorella Anna ha tredici anni.', en: 'My sister Anna is thirteen.' },
            { text: 'Anna è alta.', en: 'Anna is tall.' },
          ],
        },
        {
          heading: 'Add objects and check endings',
          body: 'Use ho with a number and plural nouns to say what you have. If you add a colour, check that nero and rosso agree; blu does not change. Check articles separately when writing a phrase such as “the backpacks.”',
          examples: [
            { text: 'Ho due penne rosse.', en: 'I have two red pens.' },
            { text: 'Ho tre libri blu.', en: 'I have three blue books.' },
            { text: 'gli zaini neri', en: 'the black backpacks' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-2-writing-introduction',
          type: 'continue',
          prompt:
            'Write two sentences giving a real or invented name and an age from two to twenty.',
        },
        {
          id: 'it-unit-2-writing-relative',
          type: 'continue',
          prompt:
            'Write a sentence naming a real or invented brother or sister and giving their age with ha.',
        },
        {
          id: 'it-unit-2-writing-objects',
          type: 'continue',
          prompt: 'Write what you have using ho, a number, a plural object and a colour.',
        },
        {
          id: 'it-unit-2-writing-pairs',
          type: 'continue',
          prompt:
            'Write the singular and plural for “the black backpack” and “the red pen.” Check both article and adjective endings.',
        },
      ],
    },
  ],
  summary: {
    title: 'People and things: your toolkit',
    points: [
      'Family words include il padre, la madre, il fratello, la sorella and lo zio; everyday objects include il libro, la penna, lo zaino and l’ombrello.',
      'Common plurals change masculine -o to -i, feminine -a to -e, and many masculine or feminine -e nouns to -i: libro/libri, penna/penne, padre/padri, madre/madri. Not every noun follows these patterns.',
      'For the patterns practiced here: il/i before most masculine consonants, lo/gli before masculine z or s plus consonant, and l’/gli before a masculine vowel. Use la before a feminine consonant, l’ before a feminine vowel and le in the feminine plural.',
      'Present avere: io ho, tu hai, lui/lei ha, noi abbiamo, voi avete, loro hanno. Use it for age: Quanti anni hai? Ho venti anni.',
      'Numbers 0–10: zero, uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci. Numbers 11–20: undici, dodici, tredici, quattordici, quindici, sedici, diciassette, diciotto, diciannove, venti.',
      'Adjectives often follow nouns. Nero, rosso and alto agree with gender and number: zaino nero/zaini neri, penna rossa/penne rosse. Blu stays the same.',
    ],
  },
  exam: {
    id: 'it-unit-2-exam',
    title: 'People and things review',
    exercises: [
      {
        id: 'it-unit-2-exam-sister',
        type: 'choice',
        prompt: 'Which phrase means “the sister”?',
        options: ['la sorella', 'il fratello', 'lo zio', 'la madre'],
        answer: 'la sorella',
        explanation: 'La sorella is “the sister”; la madre is “the mother.”',
      },
      {
        id: 'it-unit-2-exam-article',
        type: 'choice',
        prompt: 'Choose “the male student.”',
        options: ['lo studente', 'il studente', 'la studente', 'gli studente'],
        answer: 'lo studente',
        explanation:
          'Studente begins with s plus a consonant, so its masculine singular article is lo.',
      },
      {
        id: 'it-unit-2-exam-vowel',
        type: 'choice',
        prompt: 'Choose “the umbrellas.”',
        options: ['gli ombrelli', 'i ombrelli', 'le ombrelli', 'lo ombrelli'],
        answer: 'gli ombrelli',
        explanation: 'Ombrelli is masculine plural and begins with a vowel, so it takes gli.',
      },
      {
        id: 'it-unit-2-exam-feminine-vowel',
        type: 'choice',
        prompt: 'Choose “the female friend.”',
        options: ['l’amica', 'la amica', 'il amica', 'lo amica'],
        answer: 'l’amica',
        explanation: 'Before a vowel, the feminine singular article la becomes l’.',
      },
      {
        id: 'it-unit-2-exam-plural',
        type: 'text',
        prompt: 'Complete the plural: il padre → i _____. Type the noun only.',
        answer: ['padri'],
        explanation: 'The masculine noun padre ends in -e and becomes padri in the plural.',
      },
      {
        id: 'it-unit-2-exam-avere',
        type: 'choice',
        prompt: 'Complete “We have two books”: Noi _____ due libri.',
        options: ['abbiamo', 'avete', 'hanno', 'hai'],
        answer: 'abbiamo',
        explanation: 'Noi goes with abbiamo: noi abbiamo means “we have.”',
      },
      {
        id: 'it-unit-2-exam-they-have',
        type: 'choice',
        prompt: 'Complete “They have two pens”: Loro _____ due penne.',
        options: ['hanno', 'avete', 'ha', 'ho'],
        answer: 'hanno',
        explanation: 'Loro goes with hanno: loro hanno means “they have.”',
      },
      {
        id: 'it-unit-2-exam-age',
        type: 'choice',
        prompt: 'How do you say “She is sixteen years old”?',
        options: [
          'Lei ha sedici anni.',
          'Lei è sedici anni.',
          'Lei ho sedici anni.',
          'Lei ha sei anni.',
        ],
        answer: 'Lei ha sedici anni.',
        explanation: 'Use ha, “has,” to express her age; sedici means sixteen.',
      },
      {
        id: 'it-unit-2-exam-number',
        type: 'choice',
        prompt: 'Which word means nineteen?',
        options: ['diciannove', 'diciotto', 'nove', 'venti'],
        answer: 'diciannove',
        explanation: 'Diciannove is nineteen; diciotto is eighteen and nove is nine.',
      },
      {
        id: 'it-unit-2-exam-agreement',
        type: 'choice',
        prompt: 'Choose “the red pens.”',
        options: ['le penne rosse', 'le penne rossi', 'i penne rosse', 'la penna rossa'],
        answer: 'le penne rosse',
        explanation: 'Penne is feminine plural, so use le and the feminine plural adjective rosse.',
      },
      {
        id: 'it-unit-2-exam-blue',
        type: 'boolean',
        prompt: 'In i libri blu, blu changes to agree with masculine plural libri.',
        answer: false,
        explanation: 'Blu stays the same: il libro blu, i libri blu.',
      },
    ],
  },
};
