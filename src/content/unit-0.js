// Pronunciation references:
// https://elias.unix.fas.harvard.edu/languages/swahili/beginning/1/swahili-vowels
// http://faculty.las.illinois.edu/cls/Language/swahili/swahili.html
// https://journals.udsm.ac.tz/index.php/kiswahili/article/download/3227/3164
export const unit0 = {
  id: 'unit-0',
  title: 'Sounds and spelling',
  subtitle: 'A first look at spoken and written Swahili',
  overview:
    'Begin with five clear vowels, simple syllables and useful spelling contrasts. Read, listen and say a few everyday words before starting conversations.',
  lessons: [
    {
      id: 'unit-0-vowels-vocabulary',
      title: 'Five vowels, first words',
      skill: 'Vocabulary',
      duration: 12,
      intro:
        'Meet the five Swahili vowels through everyday words. You do not need to know any Swahili yet.',
      explanation: [
        {
          heading: 'Five steady vowels',
          body: 'Swahili has five vowel letters: a, e, i, o and u. Their sounds stay relatively steady, even in an unstressed syllable. Try not to add a second, gliding sound to e or o. Accents vary, so listen to a Swahili speaker whenever you can.',
          examples: [
            { text: 'baba', en: 'father — two a vowels' },
            { text: 'meza', en: 'table — e, then a' },
            { text: 'kiti', en: 'chair — two i vowels' },
            { text: 'moto', en: 'fire — two o vowels' },
            { text: 'kuku', en: 'chicken — two u vowels' },
          ],
        },
        {
          heading: 'How to shape them',
          body: 'For a, open your mouth. For e, keep your tongue in the middle of its height and toward the front; for i, raise it higher in front. For o, round your lips with your tongue at mid height toward the back; for u, keep the lips rounded and raise the tongue higher at the back. Keep each sound steady rather than relying on an English spelling.',
        },
        {
          heading: 'A vowel can change the word',
          body: 'Kiti and kitu differ in their last vowel. Sema and soma differ in their first vowel. Keep i distinct from u and e distinct from o: each difference matters.',
          examples: [
            { text: 'kiti', en: 'chair' },
            { text: 'kitu', en: 'thing' },
            { text: 'sema', en: 'say!' },
            { text: 'soma', en: 'read!' },
          ],
        },
      ],
      exercises: [
        {
          id: 'u0-vocab-five-vowels',
          type: 'choice',
          prompt: 'Which list contains the five Swahili vowel letters?',
          options: ['a, e, i, o, u', 'a, e, i, o, y', 'a, i, o, u, w', 'e, i, o, u, y'],
          answer: 'a, e, i, o, u',
          explanation: 'The five vowel letters are a, e, i, o and u.',
        },
        {
          id: 'u0-vocab-chair',
          type: 'choice',
          prompt: 'Which word means “chair”?',
          options: ['kiti', 'kitu', 'moto', 'kuku'],
          answer: 'kiti',
          explanation: 'Kiti means “chair”; kitu, with a final u instead of i, means “thing.”',
        },
        {
          id: 'u0-vocab-vowel-shape',
          type: 'boolean',
          prompt: 'For a clear Swahili e or o, aim for a steady vowel rather than adding a glide.',
          answer: true,
          explanation:
            'The vowel should remain relatively steady; do not add a y-like glide to e or a w-like glide to o.',
        },
        {
          id: 'u0-vocab-thing-vowel',
          type: 'text',
          prompt: 'The word kitu means “thing.” Type its final vowel letter.',
          answer: ['u'],
          explanation: 'Kitu ends in u; the word kiti ends in i and means “chair.”',
        },
        {
          id: 'u0-vocab-read',
          type: 'choice',
          prompt: 'Which word means “read!” rather than “say!”?',
          options: ['soma', 'sema', 'kiti', 'meza'],
          answer: 'soma',
          explanation: 'Soma means “read!”; sema, with e in the first syllable, means “say!”',
        },
        {
          id: 'u0-vocab-rounded',
          type: 'choice',
          prompt: 'Which two vowels in this lesson are made with rounded lips?',
          options: ['o and u', 'e and i', 'a and e', 'a and i'],
          answer: 'o and u',
          explanation: 'Both o and u use rounded lips; the tongue is higher for u than for o.',
        },
      ],
    },
    {
      id: 'unit-0-syllables-reading',
      title: 'Read the beats and letter pairs',
      skill: 'Reading',
      duration: 14,
      intro:
        'Break a few words into syllables, then notice how s, sh and ch are written and pronounced.',
      explanation: [
        {
          heading: 'Syllables are sound beats',
          body: 'A syllable is a beat in a word. Many Swahili syllables end in a vowel. Read kiti as ki-ti and kitabu as ki-ta-bu, keeping each vowel clear. The hyphens here are only practice marks: normally write kiti and kitabu without them.',
          examples: [
            { text: 'kiti', en: 'chair — ki-ti, two syllables' },
            { text: 'meza', en: 'table — me-za, two syllables' },
            { text: 'kitabu', en: 'book — ki-ta-bu, three syllables' },
          ],
        },
        {
          heading: 'Give one beat a little emphasis',
          body: 'Stress usually falls on the second-to-last syllable. In ki-TA-bu, make TA a little more prominent while still saying ki and bu clearly. Capital letters here show emphasis only; the normal spelling is kitabu.',
          examples: [
            { text: 'kitabu', en: 'book — ki-TA-bu' },
            { text: 'kiti', en: 'chair — KI-ti' },
          ],
        },
        {
          heading: 'Look closely at s, sh and ch',
          body: 'The letter s and the pair sh are different sounds: for sh the tongue is farther back. The two letters sh represent one sound. The two letters ch also represent one sound: it starts with a brief stop and releases into a sh-like sound. Do not separate either letter pair when reading these words.',
          examples: [
            { text: 'safi', en: 'clean — starts with s' },
            { text: 'shule', en: 'school — starts with sh; shu-le' },
            { text: 'chupa', en: 'bottle — starts with ch; chu-pa' },
          ],
        },
        {
          heading: 'Notice repeated letters',
          body: 'Taa means “lamp” and is written with two a letters. Preserve both letters when you write it. Read the a as a sustained vowel rather than inserting a different sound between the letters.',
          examples: [{ text: 'taa', en: 'lamp' }],
        },
      ],
      exercises: [
        {
          id: 'u0-reading-kitabu-beats',
          type: 'choice',
          prompt: 'Which practice breakdown shows the syllables in kitabu?',
          options: ['ki-ta-bu', 'kit-ab-u', 'k-itabu', 'ki-tabu'],
          answer: 'ki-ta-bu',
          explanation:
            'Kitabu has three syllables: ki-ta-bu. The hyphens are not part of its normal spelling.',
        },
        {
          id: 'u0-reading-sh',
          type: 'boolean',
          prompt: 'In shule, the letters sh represent one sound.',
          answer: true,
          explanation: 'Sh is a two-letter spelling for one sound; shule breaks down as shu-le.',
        },
        {
          id: 'u0-reading-ch',
          type: 'choice',
          prompt: 'Which word starts with ch, the sound with a brief stop before its release?',
          options: ['chupa', 'shule', 'safi', 'meza'],
          answer: 'chupa',
          explanation: 'Chupa starts with ch. Shule starts with sh, and safi starts with s.',
        },
        {
          id: 'u0-reading-chu',
          type: 'text',
          prompt: 'Type the first syllable of chupa using its three written letters.',
          answer: ['chu'],
          explanation: 'Chupa breaks down as chu-pa; keep the two letters ch together.',
        },
        {
          id: 'u0-reading-stress',
          type: 'choice',
          prompt: 'Which syllable normally gets the main emphasis in ki-ta-bu?',
          options: ['ta', 'ki', 'bu', 'All three equally'],
          answer: 'ta',
          explanation:
            'Ta is the second-to-last syllable: ki-TA-bu. The other vowels remain clear too.',
        },
        {
          id: 'u0-reading-s-sh',
          type: 'boolean',
          prompt: 'Safi and shule start with the same consonant sound.',
          answer: false,
          explanation:
            'Safi starts with s, while shule starts with the different sound written sh.',
        },
      ],
    },
    {
      id: 'unit-0-everyday-words-listening',
      title: 'Listen for familiar sounds',
      skill: 'Listening',
      duration: 12,
      intro:
        'Listen to someone pointing out a school and things in it. Replay the audio if available; otherwise use the transcript.',
      explanation: [
        {
          heading: 'Listen for whole words',
          body: 'Listen for shule, kiti, meza and chupa. You already know their meanings: school, chair, table and bottle. Listen for the repeated words as well as the first sounds sh, k, m and ch.',
          examples: [
            { text: 'shule', en: 'school' },
            { text: 'kiti', en: 'chair' },
            { text: 'meza', en: 'table' },
            { text: 'chupa', en: 'bottle' },
          ],
        },
        {
          heading: 'A few useful chunks',
          body: 'In this recording Hiki ni kiti means “This is a chair,” and Hii ni meza means “This is a table.” Chupa iko mezani means “The bottle is on the table.” You can understand the scene without learning the grammar yet.',
          examples: [
            { text: 'Hiki ni kiti.', en: 'This is a chair.' },
            { text: 'Hii ni meza.', en: 'This is a table.' },
            { text: 'Chupa iko mezani.', en: 'The bottle is on the table.' },
          ],
        },
        {
          heading: 'Hear the difference',
          body: 'Listen for sh in shule, ch in chupa and s in safi. The last sentence includes maji, “water,” and safi, “clean.” The final vowels of kiti are both i; contrast it with kitu, “thing,” which ends in u.',
          examples: [
            { text: 'Haya ni maji safi.', en: 'This is clean water.' },
            { text: 'kitu', en: 'thing' },
          ],
        },
      ],
      audio: {
        text: 'Hii ni shule. Hiki ni kiti. Kiti kiko hapa. Hii ni meza. Hii ni chupa. Chupa iko mezani. Haya ni maji safi.',
        translation:
          'This is a school. This is a chair. The chair is here. This is a table. This is a bottle. The bottle is on the table. This is clean water.',
      },
      exercises: [
        {
          id: 'u0-listening-first',
          type: 'choice',
          prompt: 'What does the speaker point out first?',
          options: ['A school', 'A chair', 'A table', 'A bottle'],
          answer: 'A school',
          explanation: 'The first sentence is Hii ni shule: “This is a school.”',
        },
        {
          id: 'u0-listening-chair',
          type: 'choice',
          prompt: 'Which word for “chair” is repeated in the recording?',
          options: ['kiti', 'kitu', 'meza', 'shule'],
          answer: 'kiti',
          explanation: 'Kiti, “chair,” occurs in Hiki ni kiti and Kiti kiko hapa.',
        },
        {
          id: 'u0-listening-bottle',
          type: 'boolean',
          prompt: 'The speaker says that the bottle is on the table.',
          answer: true,
          explanation: 'Chupa iko mezani means “The bottle is on the table.”',
        },
        {
          id: 'u0-listening-ch-sound',
          type: 'choice',
          prompt: 'Which word for “bottle” begins with ch in the recording?',
          options: ['chupa', 'shule', 'safi', 'kiti'],
          answer: 'chupa',
          explanation:
            'Chupa means “bottle” and starts with ch; shule starts with sh, and safi starts with s.',
        },
        {
          id: 'u0-listening-water',
          type: 'choice',
          prompt: 'What is the water described as?',
          options: ['Clean', 'Hot', 'Cold', 'Salty'],
          answer: 'Clean',
          explanation: 'Haya ni maji safi means “This is clean water”; safi means “clean.”',
        },
        {
          id: 'u0-listening-school-spelling',
          type: 'text',
          prompt: 'Type the Swahili word for “school” heard in the first sentence.',
          answer: ['shule'],
          explanation: 'Shule means “school” and begins with the two-letter spelling sh.',
        },
      ],
    },
    {
      id: 'unit-0-sounds-speaking',
      title: 'Say the sounds aloud',
      skill: 'Speaking',
      duration: 10,
      intro:
        'Practice gently and at your own pace. These activities are for speaking aloud, not automatic marking.',
      explanation: [
        {
          heading: 'Warm up the vowels',
          body: 'Say a, e, i, o and u slowly. Open your mouth for a; keep e and i toward the front, and round your lips for o and u. Keep each vowel steady. If audio is available, listen and imitate rather than converting the sounds into English spelling.',
          examples: [
            { text: 'baba', en: 'father' },
            { text: 'meza', en: 'table' },
            { text: 'kiti', en: 'chair' },
            { text: 'moto', en: 'fire' },
            { text: 'kuku', en: 'chicken' },
          ],
        },
        {
          heading: 'Keep contrasts clear',
          body: 'Alternate kiti and kitu, changing the last vowel from i to u. Then alternate sema and soma, changing the first vowel from e to o. Aim for distinct, steady vowels rather than speaking quickly.',
          examples: [
            { text: 'kiti', en: 'chair' },
            { text: 'kitu', en: 'thing' },
            { text: 'sema', en: 'say!' },
            { text: 'soma', en: 'read!' },
          ],
        },
        {
          heading: 'Join the beats',
          body: 'Tap ki-ta-bu, then say the whole word smoothly with a little emphasis on TA. Practice safi, shule and chupa, keeping s, sh and ch distinct. You can listen to the preceding lesson again for examples.',
          examples: [
            { text: 'kitabu', en: 'book — ki-TA-bu' },
            { text: 'safi', en: 'clean' },
            { text: 'shule', en: 'school' },
            { text: 'chupa', en: 'bottle' },
          ],
        },
      ],
      exercises: [
        {
          id: 'u0-speaking-five-vowels',
          type: 'continue',
          prompt: 'Say a, e, i, o and u slowly twice. Keep each vowel steady.',
        },
        {
          id: 'u0-speaking-iu',
          type: 'continue',
          prompt: 'Say kiti and kitu three times each. Make the final i and u distinct.',
        },
        {
          id: 'u0-speaking-eo',
          type: 'continue',
          prompt: 'Alternate sema and soma. Listen for the difference between e and o.',
        },
        {
          id: 'u0-speaking-syllables',
          type: 'continue',
          prompt: 'Tap ki-ta-bu, then say kitabu smoothly, with a little emphasis on ta.',
        },
        {
          id: 'u0-speaking-consonants',
          type: 'continue',
          prompt: 'Say safi, shule and chupa. Notice the different beginnings s, sh and ch.',
        },
      ],
    },
  ],
  summary: {
    title: 'Your sound and spelling toolkit',
    points: [
      'Swahili has five relatively steady vowels: a, e, i, o and u. Keep e and o from gliding into another sound.',
      'Vowels can change meaning: kiti is “chair,” kitu is “thing”; sema is “say!” and soma is “read!”',
      'Practice syllables with ki-ti and ki-ta-bu; the hyphens are only aids, not normal spelling.',
      'Stress usually falls on the second-to-last syllable: ki-TA-bu.',
      'S, sh and ch are distinct sounds. Sh and ch each use two letters to represent one sound.',
      'Taa means “lamp” and has two a letters. Shule means “school,” chupa means “bottle,” and safi means “clean.”',
    ],
  },
  exam: {
    id: 'unit-0-exam',
    title: 'Sounds and spelling review',
    exercises: [
      {
        id: 'u0-exam-vowels',
        type: 'choice',
        prompt: 'Which are the five Swahili vowel letters?',
        options: ['a, e, i, o, u', 'a, e, i, o, y', 'a, e, i, u, w', 'a, i, o, u, y'],
        answer: 'a, e, i, o, u',
        explanation: 'Swahili has five vowel letters: a, e, i, o and u.',
      },
      {
        id: 'u0-exam-steady',
        type: 'boolean',
        prompt:
          'Swahili e and o should normally be pronounced as steady vowels without an added glide.',
        answer: true,
        explanation: 'Keep e and o relatively steady rather than adding a y-like or w-like glide.',
      },
      {
        id: 'u0-exam-chair-thing',
        type: 'choice',
        prompt: 'Which pair means “chair” and “thing,” in that order?',
        options: ['kiti, kitu', 'kitu, kiti', 'sema, soma', 'shule, chupa'],
        answer: 'kiti, kitu',
        explanation:
          'Kiti means “chair,” and kitu means “thing”; their final vowels are i and u respectively.',
      },
      {
        id: 'u0-exam-say',
        type: 'text',
        prompt: 'Type the Swahili word meaning “say!”: sema or soma?',
        answer: ['sema'],
        explanation: 'Sema means “say!”; soma, with o instead of e, means “read!”',
      },
      {
        id: 'u0-exam-syllables',
        type: 'choice',
        prompt: 'How many syllables are in kitabu, “book”?',
        options: ['Three', 'One', 'Two', 'Four'],
        answer: 'Three',
        explanation: 'Kitabu breaks into three syllables: ki-ta-bu.',
      },
      {
        id: 'u0-exam-stress',
        type: 'choice',
        prompt: 'Which syllable normally receives the main emphasis in kitabu?',
        options: ['ta', 'ki', 'bu', 'None'],
        answer: 'ta',
        explanation: 'Stress usually falls on the second-to-last syllable, so say ki-TA-bu.',
      },
      {
        id: 'u0-exam-s-sh',
        type: 'boolean',
        prompt: 'The beginning of safi is the same sound as the beginning of shule.',
        answer: false,
        explanation: 'Safi begins with s; shule begins with the different sound written sh.',
      },
      {
        id: 'u0-exam-bottle',
        type: 'choice',
        prompt: 'Which spelling is the Swahili word for “bottle”?',
        options: ['chupa', 'shule', 'kiti', 'meza'],
        answer: 'chupa',
        explanation:
          'Chupa means “bottle” and begins with ch, a two-letter spelling for one sound.',
      },
      {
        id: 'u0-exam-lamp',
        type: 'text',
        prompt: 'Type the Swahili word for “lamp,” including both a letters.',
        answer: ['taa'],
        explanation: 'Taa means “lamp” and is spelled with two a letters.',
      },
    ],
  },
};
