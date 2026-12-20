export const italianUnit1 = {
  id: 'it-unit-1',
  title: 'Meeting people',
  subtitle: 'Names, origins and languages',
  overview:
    'Introduce yourself, ask where someone is from and talk about nationalities and languages. Learn the present tense of essere and choose between informal tu and polite Lei.',
  lessons: [
    {
      id: 'it-unit-1-vocabulary',
      title: 'Names, places and languages',
      skill: 'Vocabulary',
      duration: 16,
      intro: 'Build a first introduction and learn the words for asking someone about theirs.',
      explanation: [
        {
          heading: 'Ask and give a name',
          body: 'Mi chiamo means “my name is,” literally “I call myself.” Use Come ti chiami? with someone you address informally as tu. With a person you address politely as Lei, use Come si chiama? The polite form addresses one person, even though its verb form resembles the one used for “he” or “she.”',
          examples: [
            { text: 'Come ti chiami?', en: 'What is your name? (informal)' },
            { text: 'Mi chiamo Giulia.', en: 'My name is Giulia.' },
            { text: 'Come si chiama?', en: 'What is your name? (polite)' },
          ],
        },
        {
          heading: 'Where are you from?',
          body: 'Sono di means “I am from”; put a city after di. Ask Di dove sei? informally or Di dov’è? politely. Dove means “where”; dov’è joins dove and è. A city of origin and a nationality are different kinds of information.',
          examples: [
            { text: 'Di dove sei?', en: 'Where are you from? (informal)' },
            { text: 'Di dov’è?', en: 'Where are you from? (polite)' },
            { text: 'Sono di Napoli.', en: 'I am from Naples.' },
          ],
        },
        {
          heading: 'Be: essere in the present',
          body: 'Essere means “to be.” Its present forms are irregular: io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono. Io is “I,” tu is informal singular “you,” lui is “he,” lei is “she,” noi is “we,” voi is plural “you,” and loro is “they.” Polite singular Lei also takes è. The subject pronoun can often be left out when the context makes it clear; sono can mean “I am” or “they are,” so context matters. Write the accent in è.',
          examples: [
            { text: 'essere', en: 'to be' },
            { text: 'Io sono di Roma.', en: 'I am from Rome.' },
            { text: 'Tu sei di Bari.', en: 'You are from Bari. (informal singular)' },
            { text: 'Lei è di Milano.', en: 'She is from Milan; or You are from Milan. (polite)' },
            { text: 'Noi siamo di Roma.', en: 'We are from Rome.' },
            { text: 'Voi siete di Bari.', en: 'You are from Bari. (plural)' },
            { text: 'Loro sono di Milano.', en: 'They are from Milan.' },
          ],
        },
        {
          heading: 'Nationality agrees with the person',
          body: 'Nationality adjectives normally start with a lowercase letter. Italiano describes a masculine singular person and italiana a feminine singular person; the plural forms are italiani for a masculine or mixed group and italiane for a feminine group. Francese means French and has the same singular form for masculine and feminine people; its plural is francesi. Ask Di che nazionalità sei? for “What nationality are you?” informally.',
          examples: [
            { text: 'Luca è italiano.', en: 'Luca is Italian.' },
            { text: 'Giulia è italiana.', en: 'Giulia is Italian.' },
            { text: 'Luca e Giulia sono italiani.', en: 'Luca and Giulia are Italian.' },
            { text: 'Giulia e Sara sono italiane.', en: 'Giulia and Sara are Italian.' },
            { text: 'Claire è francese.', en: 'Claire is French.' },
            { text: 'Claire e Hugo sono francesi.', en: 'Claire and Hugo are French.' },
          ],
        },
        {
          heading: 'Languages are not nationalities',
          body: 'Italiano, francese and inglese can also name the languages Italian, French and English; in that use the language name does not change to match the speaker. Parlo means “I speak,” parli means “you speak” to one person informally, and parla means “he/she speaks” or polite singular “you speak.” Che lingue parli? means “What languages do you speak?” E means “and.” Do not confuse e with è, “is.”',
          examples: [
            {
              text: 'Sono italiana e parlo italiano.',
              en: 'I am Italian (feminine) and I speak Italian.',
            },
            { text: 'Parli francese?', en: 'Do you speak French? (informal)' },
            { text: 'Parla inglese?', en: 'Do you speak English? (polite)' },
            { text: 'Parlo francese e italiano.', en: 'I speak French and Italian.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-1-vocab-name',
          type: 'choice',
          prompt: 'Which question asks someone their name informally?',
          options: ['Come ti chiami?', 'Di dove sei?', 'Parli francese?', 'Sono di Napoli.'],
          answer: 'Come ti chiami?',
          explanation: 'Come ti chiami? asks “What is your name?” when addressing someone as tu.',
        },
        {
          id: 'it-unit-1-vocab-city',
          type: 'choice',
          prompt: 'How do you say “I am from Naples”?',
          options: ['Sono di Napoli.', 'Sono italiana.', 'Parlo italiano.', 'Sei di Napoli.'],
          answer: 'Sono di Napoli.',
          explanation: 'Sono di followed by a city expresses where you are from.',
        },
        {
          id: 'it-unit-1-vocab-essere',
          type: 'text',
          prompt: 'Complete “Noi ___ di Roma” with the present form of essere.',
          answer: ['siamo'],
          explanation: 'Noi siamo means “we are.”',
        },
        {
          id: 'it-unit-1-vocab-agreement',
          type: 'choice',
          prompt:
            'Giulia describes herself as Italian. Which sentence has the feminine nationality?',
          options: ['Sono italiana.', 'Sono italiano.', 'Parlo italiana.', 'Sono di italiana.'],
          answer: 'Sono italiana.',
          explanation: 'The feminine singular nationality is italiana; the language is italiano.',
        },
        {
          id: 'it-unit-1-vocab-language',
          type: 'boolean',
          prompt: 'A woman says “Parlo italiano” for “I speak Italian.”',
          answer: true,
          explanation: 'The language name italiano does not change with the speaker’s gender.',
        },
        {
          id: 'it-unit-1-vocab-polite',
          type: 'choice',
          prompt: 'Which question politely asks one person where they are from?',
          options: ['Di dov’è?', 'Di dove sei?', 'Come ti chiami?', 'Che lingue parli?'],
          answer: 'Di dov’è?',
          explanation: 'Di dov’è? uses the polite singular form è; Di dove sei? is informal.',
        },
      ],
    },
    {
      id: 'it-unit-1-reading',
      title: 'Read two introductions',
      skill: 'Reading',
      duration: 13,
      intro:
        'Read Luca’s short introduction of himself and Claire. Notice who each verb describes.',
      explanation: [
        {
          heading: 'Read the introduction',
          body: 'Luca introduces himself and then Claire. Torino is Turin, and Lione is the Italian name for Lyon, a city in France. Si chiama here means “her name is”; lei means “she,” not polite “you,” because Luca is talking about Claire.',
          examples: [
            {
              text: 'Mi chiamo Luca. Sono di Torino. Sono italiano e parlo italiano. Lei si chiama Claire. È di Lione. È francese e parla francese e italiano.',
              en: 'My name is Luca. I am from Turin. I am Italian and I speak Italian. Her name is Claire. She is from Lyon. She is French and speaks French and Italian.',
            },
          ],
        },
        {
          heading: 'Follow the subject',
          body: 'After Claire is introduced, è and parla refer to her even without repeating lei. Sono in Luca’s introduction refers to Luca, but the same verb can mean “they are” in a different context. Use the surrounding names and sentences to follow the subject.',
          examples: [
            { text: 'Lei è francese. Parla francese.', en: 'She is French. She speaks French.' },
            { text: 'Loro sono francesi.', en: 'They are French.' },
          ],
        },
        {
          heading: 'Cities, people and languages',
          body: 'Di Torino tells you Luca’s city of origin, not his language. Italiano describes Luca’s nationality after sono, but names the language after parlo. Francese similarly describes Claire after è and names a language after parla. E joins words or ideas and has no accent; è means “is.”',
          examples: [
            { text: 'È francese e parla italiano.', en: 'She is French and speaks Italian.' },
            { text: 'Sono di Torino.', en: 'I am from Turin.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-1-reading-name',
          type: 'choice',
          prompt: 'Who is introducing himself at the start of the passage?',
          options: ['Luca', 'Claire', 'Hugo', 'Giulia'],
          answer: 'Luca',
          explanation: 'The passage begins “Mi chiamo Luca”: “My name is Luca.”',
        },
        {
          id: 'it-unit-1-reading-city',
          type: 'choice',
          prompt: 'Which city is Claire from?',
          options: ['Lyon', 'Turin', 'Naples', 'Rome'],
          answer: 'Lyon',
          explanation: 'È di Lione refers to Claire; Lione is Lyon.',
        },
        {
          id: 'it-unit-1-reading-nationality',
          type: 'text',
          prompt: 'In the passage, what Italian nationality adjective describes Claire?',
          answer: ['francese'],
          explanation: 'È francese means “She is French.”',
        },
        {
          id: 'it-unit-1-reading-languages',
          type: 'choice',
          prompt: 'Which languages does Claire speak according to the passage?',
          options: [
            'French and Italian',
            'Italian and English',
            'French and English',
            'Only Italian',
          ],
          answer: 'French and Italian',
          explanation: 'Parla francese e italiano means “She speaks French and Italian.”',
        },
        {
          id: 'it-unit-1-reading-pronoun',
          type: 'boolean',
          prompt: 'In “Lei si chiama Claire. È di Lione,” the subject of è is Claire.',
          answer: true,
          explanation: 'Claire remains the subject even though lei is not repeated before è.',
        },
        {
          id: 'it-unit-1-reading-e',
          type: 'choice',
          prompt: 'In “È francese e parla italiano,” which word means “and”?',
          options: ['e', 'è', 'parla', 'francese'],
          answer: 'e',
          explanation: 'Unaccented e means “and”; accented è means “is.”',
        },
      ],
    },
    {
      id: 'it-unit-1-listening',
      title: 'Listen to a first meeting',
      skill: 'Listening',
      duration: 13,
      intro:
        'Listen to Sara and Hugo introduce themselves. Replay the audio if available, or use the transcript.',
      explanation: [
        {
          heading: 'Listen for the names and cities',
          body: 'Sara speaks first and Hugo answers. The transcript labels each speaker by name. Mi chiamo introduces a name; sono di introduces a city. Napoli is Naples and Parigi is Paris.',
          examples: [
            { text: 'Mi chiamo Sara. Sono di Napoli.', en: 'My name is Sara. I am from Naples.' },
            { text: 'Mi chiamo Hugo. Sono di Parigi.', en: 'My name is Hugo. I am from Paris.' },
          ],
        },
        {
          heading: 'Hear the nationalities and languages',
          body: 'Sara says italiana for her nationality and italiano for the language she speaks. Hugo says francese for both his nationality and the French language. Listen for sono before a nationality and parlo before a language.',
          examples: [
            { text: 'Sono italiana e parlo italiano.', en: 'I am Italian and I speak Italian.' },
            { text: 'Sono francese e parlo francese.', en: 'I am French and I speak French.' },
          ],
        },
        {
          heading: 'A question and an answer',
          body: 'E tu? means “And you?” and invites the other person to give the same kind of information. Parli italiano? asks informally “Do you speak Italian?” Sì means “yes”; it has an accent. In the recording Hugo answers Sara’s question.',
          examples: [
            { text: 'E tu?', en: 'And you? (informal singular)' },
            {
              text: 'Parli italiano? Sì, parlo italiano.',
              en: 'Do you speak Italian? Yes, I speak Italian.',
            },
          ],
        },
      ],
      audio: {
        text: 'Sara: Ciao, mi chiamo Sara. Sono di Napoli. Sono italiana e parlo italiano. E tu? Hugo: Ciao, mi chiamo Hugo. Sono di Parigi. Sono francese e parlo francese. Sara: Parli italiano? Hugo: Sì, parlo italiano.',
        translation:
          'Sara: Hi, my name is Sara. I am from Naples. I am Italian and I speak Italian. And you? Hugo: Hi, my name is Hugo. I am from Paris. I am French and I speak French. Sara: Do you speak Italian? Hugo: Yes, I speak Italian.',
      },
      exercises: [
        {
          id: 'it-unit-1-listening-first',
          type: 'choice',
          prompt: 'Who speaks first?',
          options: ['Sara', 'Hugo', 'Luca', 'Claire'],
          answer: 'Sara',
          explanation: 'The first speaker says “Mi chiamo Sara.”',
        },
        {
          id: 'it-unit-1-listening-origin',
          type: 'choice',
          prompt: 'Where is Hugo from?',
          options: ['Paris', 'Naples', 'Turin', 'Lyon'],
          answer: 'Paris',
          explanation: 'Hugo says “Sono di Parigi”: “I am from Paris.”',
        },
        {
          id: 'it-unit-1-listening-sara',
          type: 'text',
          prompt: 'Type the Italian nationality word Sara uses to describe herself.',
          answer: ['italiana'],
          explanation: 'Sara says “Sono italiana,” using the feminine singular adjective.',
        },
        {
          id: 'it-unit-1-listening-hugo',
          type: 'boolean',
          prompt: 'Hugo says he speaks French.',
          answer: true,
          explanation: 'Hugo says “Parlo francese”: “I speak French.”',
        },
        {
          id: 'it-unit-1-listening-question',
          type: 'choice',
          prompt: 'What does Sara ask Hugo at the end?',
          options: [
            'Whether he speaks Italian',
            'Whether he is from Naples',
            'Whether he is French',
            'Whether he speaks English',
          ],
          answer: 'Whether he speaks Italian',
          explanation: 'Parli italiano? means “Do you speak Italian?”',
        },
        {
          id: 'it-unit-1-listening-answer',
          type: 'choice',
          prompt: 'How does Hugo answer the question about Italian?',
          options: [
            'Yes, he speaks it.',
            'No, he does not speak it.',
            'He is from Rome.',
            'He is Italian.',
          ],
          answer: 'Yes, he speaks it.',
          explanation: 'He replies “Sì, parlo italiano”: “Yes, I speak Italian.”',
        },
      ],
    },
    {
      id: 'it-unit-1-speaking',
      title: 'Introduce yourself aloud',
      skill: 'Speaking',
      duration: 12,
      intro:
        'Practice aloud by yourself or with a partner. These activities are self-reported, not automatically marked.',
      explanation: [
        {
          heading: 'Make an introduction',
          body: 'Give your name and city using mi chiamo and sono di. Then add a nationality you know, choosing the adjective form that describes the person. You can use a fictional identity if you prefer.',
          examples: [
            {
              text: 'Mi chiamo Giulia. Sono di Roma. Sono italiana.',
              en: 'My name is Giulia. I am from Rome. I am Italian.',
            },
            {
              text: 'Mi chiamo Luca. Sono di Torino. Sono italiano.',
              en: 'My name is Luca. I am from Turin. I am Italian.',
            },
          ],
        },
        {
          heading: 'Ask and answer informally',
          body: 'With an informal tu, ask Come ti chiami? and Di dove sei? Let your voice rise naturally on the questions. To ask about a language, use Parli italiano? Answer with Sì, parlo italiano if that is true for you or your fictional character.',
          examples: [
            {
              text: 'Come ti chiami? Mi chiamo Giulia.',
              en: 'What is your name? My name is Giulia.',
            },
            { text: 'Di dove sei? Sono di Roma.', en: 'Where are you from? I am from Rome.' },
          ],
        },
        {
          heading: 'Practice polite singular Lei',
          body: 'In a polite first meeting with one person, use Come si chiama? and Di dov’è? instead of the informal tu forms. Lei uses third-person singular forms such as è and parla; a capital Lei in writing helps distinguish the polite address from lei, “she.”',
          examples: [
            { text: 'Come si chiama?', en: 'What is your name? (polite)' },
            { text: 'Di dov’è?', en: 'Where are you from? (polite)' },
            { text: 'Parla inglese?', en: 'Do you speak English? (polite)' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-1-speaking-intro',
          type: 'continue',
          prompt:
            'Say your name and a city of origin aloud, using mi chiamo and sono di. Use a fictional identity if you prefer.',
        },
        {
          id: 'it-unit-1-speaking-nationality',
          type: 'continue',
          prompt:
            'Introduce Giulia as Italian, then Luca as Italian. Say italiana and italiano distinctly.',
        },
        {
          id: 'it-unit-1-speaking-informal',
          type: 'continue',
          prompt:
            'Ask an imaginary friend their name and city informally. Answer each question as that friend.',
        },
        {
          id: 'it-unit-1-speaking-polite',
          type: 'continue',
          prompt:
            'Ask one person their name and city politely. Repeat the two questions with the informal tu forms.',
        },
        {
          id: 'it-unit-1-speaking-languages',
          type: 'continue',
          prompt:
            'Ask Parli italiano? and practice the answer Sì, parlo italiano. Then name another language from the lesson.',
        },
      ],
    },
    {
      id: 'it-unit-1-writing',
      title: 'Write a short introduction',
      skill: 'Writing',
      duration: 12,
      intro:
        'Write on paper or in your own notes. These activities are self-reported and are not automatically marked.',
      explanation: [
        {
          heading: 'Write about yourself or a character',
          body: 'Write separate sentences for a name, a city and a nationality. Use di before a city and make the nationality adjective agree with the person. Begin each sentence with a capital letter and finish it with a full stop.',
          examples: [
            {
              text: 'Mi chiamo Sara. Sono di Napoli. Sono italiana.',
              en: 'My name is Sara. I am from Naples. I am Italian.',
            },
            {
              text: 'Mi chiamo Hugo. Sono di Parigi. Sono francese.',
              en: 'My name is Hugo. I am from Paris. I am French.',
            },
          ],
        },
        {
          heading: 'Add languages',
          body: 'Use parlo to say what you speak. The language name stays italiano even when the speaker is italiana. Join two language names with e, “and.” Names of languages and nationality adjectives are normally lowercase in Italian.',
          examples: [
            { text: 'Sono italiana e parlo italiano.', en: 'I am Italian and I speak Italian.' },
            { text: 'Parlo francese e italiano.', en: 'I speak French and Italian.' },
          ],
        },
        {
          heading: 'Check the questions and accents',
          body: 'Write a question mark after a question. Use sei and ti chiami for informal tu; use è and si chiama for polite singular Lei. Keep the accent on è, “is,” and on sì, “yes”; e without an accent means “and.”',
          examples: [
            { text: 'Di dove sei?', en: 'Where are you from? (informal)' },
            { text: 'Di dov’è?', en: 'Where are you from? (polite)' },
            { text: 'Sì, parlo italiano.', en: 'Yes, I speak Italian.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-1-writing-intro',
          type: 'continue',
          prompt:
            'Write three sentences introducing yourself or a fictional person by name, city and nationality. Check the adjective ending.',
        },
        {
          id: 'it-unit-1-writing-language',
          type: 'continue',
          prompt:
            'Add a sentence saying which language or languages you or your character speak. Use parlo and a language name from the lesson.',
        },
        {
          id: 'it-unit-1-writing-informal',
          type: 'continue',
          prompt:
            'Write informal questions asking a new friend their name, city and whether they speak Italian.',
        },
        {
          id: 'it-unit-1-writing-polite',
          type: 'continue',
          prompt:
            'Rewrite your name and city questions for a polite meeting with one person. Check si chiama and dov’è.',
        },
        {
          id: 'it-unit-1-writing-third-person',
          type: 'continue',
          prompt:
            'Write two sentences about Claire: where she is from and which two languages she speaks. Check è, e and parla.',
        },
      ],
    },
  ],
  summary: {
    title: 'Your introduction toolkit',
    points: [
      'Mi chiamo gives your name. Ask Come ti chiami? informally or Come si chiama? politely.',
      'Sono di plus a city gives your origin. Ask Di dove sei? informally or Di dov’è? politely.',
      'Present-tense essere: io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono. Polite singular Lei also uses è.',
      'The subject pronoun is often omitted when context is clear; sono can mean “I am” or “they are.”',
      'Nationality adjectives agree with the person: italiano/italiana, italiani/italiane; francese is the same in both singular genders, with plural francesi.',
      'Language names do not change with the speaker: an Italian woman can say “Sono italiana e parlo italiano.” Parlo, parli and parla mean “I speak,” informal “you speak,” and “he/she/polite you speak.”',
      'Use informal tu with sei and ti chiami; polite singular Lei uses è and si chiama. Write è for “is,” e for “and,” and sì for “yes.”',
    ],
  },
  exam: {
    id: 'it-unit-1-exam',
    title: 'Introductions check-in',
    exercises: [
      {
        id: 'it-unit-1-exam-name',
        type: 'choice',
        prompt: 'Which answer gives your name?',
        options: ['Mi chiamo Luca.', 'Sono di Torino.', 'Parlo francese.', 'Di dove sei?'],
        answer: 'Mi chiamo Luca.',
        explanation: 'Mi chiamo Luca means “My name is Luca.”',
      },
      {
        id: 'it-unit-1-exam-city',
        type: 'choice',
        prompt: 'How do you say “I am from Rome”?',
        options: ['Sono di Roma.', 'Sono italiana.', 'Parlo italiano.', 'Di dove sei?'],
        answer: 'Sono di Roma.',
        explanation: 'Sono di plus a city gives your origin.',
      },
      {
        id: 'it-unit-1-exam-noi',
        type: 'text',
        prompt: 'Complete “Noi ___ di Roma” with the correct form of essere.',
        answer: ['siamo'],
        explanation: 'Noi siamo means “we are.”',
      },
      {
        id: 'it-unit-1-exam-voi',
        type: 'choice',
        prompt: 'Which form completes “Voi ___ di Bari”?',
        options: ['siete', 'sei', 'siamo', 'è'],
        answer: 'siete',
        explanation: 'Voi siete means “you are” when addressing more than one person.',
      },
      {
        id: 'it-unit-1-exam-subject',
        type: 'boolean',
        prompt: 'The form sono can mean “I am” or “they are,” depending on context.',
        answer: true,
        explanation:
          'Io sono and loro sono share the same verb form; context identifies the subject.',
      },
      {
        id: 'it-unit-1-exam-gender',
        type: 'choice',
        prompt: 'Which sentence describes Giulia as Italian?',
        options: [
          'Giulia è italiana.',
          'Giulia è italiano.',
          'Giulia parla italiana.',
          'Giulia è di italiana.',
        ],
        answer: 'Giulia è italiana.',
        explanation: 'Italiana is the feminine singular nationality adjective.',
      },
      {
        id: 'it-unit-1-exam-plural',
        type: 'choice',
        prompt: 'Complete “Giulia e Sara sono ___” to say both women are Italian.',
        options: ['italiane', 'italiani', 'italiana', 'italiano'],
        answer: 'italiane',
        explanation: 'Italiane is the feminine plural nationality adjective.',
      },
      {
        id: 'it-unit-1-exam-language',
        type: 'choice',
        prompt: 'Which sentence means “I am Italian” (feminine) “and I speak Italian”?',
        options: [
          'Sono italiana e parlo italiano.',
          'Sono italiano e parlo italiana.',
          'Sono di italiana e parlo italiano.',
          'Sono italiana è parlo italiana.',
        ],
        answer: 'Sono italiana e parlo italiano.',
        explanation:
          'Italiana agrees with the woman; italiano names the language and does not change.',
      },
      {
        id: 'it-unit-1-exam-polite',
        type: 'choice',
        prompt: 'Which question politely asks one person their name?',
        options: ['Come si chiama?', 'Come ti chiami?', 'Di dove sei?', 'Parli italiano?'],
        answer: 'Come si chiama?',
        explanation: 'Come si chiama? is polite singular; Come ti chiami? is informal.',
      },
      {
        id: 'it-unit-1-exam-question',
        type: 'choice',
        prompt: 'What does “Parli francese?” ask an informal conversation partner?',
        options: [
          'Do you speak French?',
          'Are you French?',
          'Where are you from?',
          'What is your name?',
        ],
        answer: 'Do you speak French?',
        explanation:
          'Parli means “you speak” informally, and francese here names the French language.',
      },
      {
        id: 'it-unit-1-exam-accent',
        type: 'choice',
        prompt: 'Which word means “is” rather than “and”?',
        options: ['è', 'e', 'sì', 'di'],
        answer: 'è',
        explanation: 'Accented è means “is”; unaccented e means “and.”',
      },
    ],
  },
};
