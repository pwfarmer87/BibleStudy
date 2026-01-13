import axios from 'axios';

export interface GreekWord {
  strongs: string;
  word: string;
  transliteration: string;
  pronunciation: string;
  definition: string;
  kjvUsage: string;
  derivation: string;
  occurrences: number;
}

export interface HebrewWord {
  strongs: string;
  word: string;
  transliteration: string;
  pronunciation: string;
  definition: string;
  kjvUsage: string;
  derivation: string;
  occurrences: number;
}

export interface InterlinearWord {
  original: string;
  transliteration: string;
  strongs: string;
  morphology: string;
  english: string;
  language: 'hebrew' | 'greek';
}

export interface InterlinearVerse {
  book: string;
  chapter: number;
  verse: number;
  words: InterlinearWord[];
}

// Sample Greek lexicon data (Strong's G1-G100 for demo)
const GREEK_LEXICON: Record<string, GreekWord> = {
  'G1': {
    strongs: 'G1',
    word: 'Α',
    transliteration: 'A',
    pronunciation: 'al-fah',
    definition: 'The first letter of the Greek alphabet. Used as a prefix denoting negation or privation.',
    kjvUsage: 'Alpha',
    derivation: 'Of Hebrew origin',
    occurrences: 4,
  },
  'G25': {
    strongs: 'G25',
    word: 'ἀγαπάω',
    transliteration: 'agapaō',
    pronunciation: 'ag-ap-ah-o',
    definition: 'To love in a social or moral sense; to love deeply, cherish',
    kjvUsage: 'love, beloved',
    derivation: 'From ἀγάπη (agape)',
    occurrences: 143,
  },
  'G26': {
    strongs: 'G26',
    word: 'ἀγάπη',
    transliteration: 'agapē',
    pronunciation: 'ag-ah-pay',
    definition: 'Love, affection, good-will, benevolence. The love of God for man and of man for God.',
    kjvUsage: 'love, charity, feast of charity',
    derivation: 'From G25',
    occurrences: 116,
  },
  'G40': {
    strongs: 'G40',
    word: 'ἅγιος',
    transliteration: 'hagios',
    pronunciation: 'hag-ee-os',
    definition: 'Sacred, holy, set apart for God, worthy of veneration',
    kjvUsage: 'holy, saint, Holy One',
    derivation: 'From ἅζω (hazō) - to venerate',
    occurrences: 233,
  },
  'G3056': {
    strongs: 'G3056',
    word: 'λόγος',
    transliteration: 'logos',
    pronunciation: 'log-os',
    definition: 'A word, speech, divine utterance, doctrine, teaching. The expression of thought. In John 1:1, Christ as the personal wisdom and power of God.',
    kjvUsage: 'word, saying, account, speech, Word, thing, reason',
    derivation: 'From G3004 (legō)',
    occurrences: 330,
  },
  'G4151': {
    strongs: 'G4151',
    word: 'πνεῦμα',
    transliteration: 'pneuma',
    pronunciation: 'pnyoo-mah',
    definition: 'Spirit, breath, wind. The Holy Spirit, the human spirit, or spiritual beings.',
    kjvUsage: 'Spirit, spirit, ghost, wind, spiritual',
    derivation: 'From G4154 (pneō) - to breathe',
    occurrences: 385,
  },
  'G5485': {
    strongs: 'G5485',
    word: 'χάρις',
    transliteration: 'charis',
    pronunciation: 'khar-ece',
    definition: 'Grace, graciousness, kindness, favor. The divine influence upon the heart and its reflection in life.',
    kjvUsage: 'grace, favour, thanks, pleasure, gift',
    derivation: 'From G5463 (chairō) - to rejoice',
    occurrences: 156,
  },
  'G4102': {
    strongs: 'G4102',
    word: 'πίστις',
    transliteration: 'pistis',
    pronunciation: 'pis-tis',
    definition: 'Faith, belief, trust, confidence, fidelity. Conviction of the truth of anything.',
    kjvUsage: 'faith, assurance, belief, fidelity',
    derivation: 'From G3982 (peithō) - to persuade',
    occurrences: 244,
  },
  'G2316': {
    strongs: 'G2316',
    word: 'θεός',
    transliteration: 'theos',
    pronunciation: 'theh-os',
    definition: 'God, the supreme Divinity. The one true God.',
    kjvUsage: 'God, god, godly',
    derivation: 'Of uncertain affinity',
    occurrences: 1343,
  },
  'G2424': {
    strongs: 'G2424',
    word: 'Ἰησοῦς',
    transliteration: 'Iēsous',
    pronunciation: 'ee-ay-sooce',
    definition: 'Jesus, the Savior. Greek form of Hebrew Yehoshua (Joshua), meaning "Yahweh saves".',
    kjvUsage: 'Jesus',
    derivation: 'Of Hebrew origin (H3091)',
    occurrences: 975,
  },
  'G5547': {
    strongs: 'G5547',
    word: 'Χριστός',
    transliteration: 'Christos',
    pronunciation: 'khris-tos',
    definition: 'Christ, the Anointed One, the Messiah. Greek equivalent of Hebrew Mashiach.',
    kjvUsage: 'Christ',
    derivation: 'From G5548 (chriō) - to anoint',
    occurrences: 569,
  },
};

// Sample Hebrew lexicon data
const HEBREW_LEXICON: Record<string, HebrewWord> = {
  'H1': {
    strongs: 'H1',
    word: 'אָב',
    transliteration: 'ʼâb',
    pronunciation: 'awb',
    definition: 'Father, in a literal and immediate, or figurative and remote application',
    kjvUsage: 'father, chief, forefather, patrimony, principal',
    derivation: 'A primitive word',
    occurrences: 1211,
  },
  'H430': {
    strongs: 'H430',
    word: 'אֱלֹהִים',
    transliteration: 'ʼĕlôhîym',
    pronunciation: 'el-o-heem',
    definition: 'God, gods, rulers, judges. Plural of H433 (Eloah). Used of the one true God and occasionally of false gods, angels, or judges.',
    kjvUsage: 'God, god, gods, judge, mighty, great',
    derivation: 'Plural of H433',
    occurrences: 2606,
  },
  'H3068': {
    strongs: 'H3068',
    word: 'יְהֹוָה',
    transliteration: 'Yᵉhôvâh',
    pronunciation: 'yeh-ho-vaw',
    definition: 'The self-existent One, the eternal I AM. The proper name of the God of Israel.',
    kjvUsage: 'LORD, GOD, JEHOVAH, variant',
    derivation: 'From H1961 (hayah) - to be',
    occurrences: 6519,
  },
  'H1697': {
    strongs: 'H1697',
    word: 'דָּבָר',
    transliteration: 'dâbâr',
    pronunciation: 'daw-bawr',
    definition: 'Word, speech, matter, thing. A word spoken; by implication, a matter or thing.',
    kjvUsage: 'word, thing, matter, commandment, saying',
    derivation: 'From H1696 (dabar) - to speak',
    occurrences: 1441,
  },
  'H7307': {
    strongs: 'H7307',
    word: 'רוּחַ',
    transliteration: 'rûwach',
    pronunciation: 'roo-akh',
    definition: 'Spirit, breath, wind, mind. The Spirit of God, the human spirit, or wind/breath.',
    kjvUsage: 'spirit, wind, breath, mind, side, blast',
    derivation: 'From H7306 (ruwach) - to breathe',
    occurrences: 378,
  },
  'H2617': {
    strongs: 'H2617',
    word: 'חֶסֶד',
    transliteration: 'checed',
    pronunciation: 'kheh-sed',
    definition: 'Loving-kindness, mercy, goodness, faithfulness. Covenant loyalty and love.',
    kjvUsage: 'mercy, kindness, lovingkindness, goodness, favour',
    derivation: 'From H2616',
    occurrences: 248,
  },
  'H6662': {
    strongs: 'H6662',
    word: 'צַדִּיק',
    transliteration: 'tsaddîyq',
    pronunciation: 'tsad-deek',
    definition: 'Righteous, just, lawful. One who is right, just, or correct.',
    kjvUsage: 'righteous, just, lawful',
    derivation: 'From H6663 (tsadaq)',
    occurrences: 206,
  },
  'H571': {
    strongs: 'H571',
    word: 'אֱמֶת',
    transliteration: 'ʼemeth',
    pronunciation: 'eh-meth',
    definition: 'Truth, faithfulness, reliability. That which is firm, stable, and trustworthy.',
    kjvUsage: 'truth, true, truly, right, faithfully',
    derivation: 'From H539 (aman)',
    occurrences: 127,
  },
  'H3478': {
    strongs: 'H3478',
    word: 'יִשְׂרָאֵל',
    transliteration: 'Yisrâʼêl',
    pronunciation: 'yis-raw-ale',
    definition: 'Israel, meaning "he strives with God" or "God strives". The name given to Jacob and his descendants.',
    kjvUsage: 'Israel',
    derivation: 'From H8280 and H410',
    occurrences: 2509,
  },
  'H8085': {
    strongs: 'H8085',
    word: 'שָׁמַע',
    transliteration: 'shâmaʻ',
    pronunciation: 'shaw-mah',
    definition: 'To hear, listen, obey. To hear intelligently with attention and response.',
    kjvUsage: 'hear, hearken, obey, listen, understand',
    derivation: 'A primitive root',
    occurrences: 1161,
  },
};

export class LexiconService {
  private greekCache: Map<string, GreekWord> = new Map();
  private hebrewCache: Map<string, HebrewWord> = new Map();

  async getGreekWord(strongsNumber: string): Promise<GreekWord | null> {
    // Normalize the Strong's number
    const normalized = strongsNumber.toUpperCase().startsWith('G')
      ? strongsNumber.toUpperCase()
      : `G${strongsNumber}`;

    // Check cache first
    if (this.greekCache.has(normalized)) {
      return this.greekCache.get(normalized)!;
    }

    // Check local lexicon
    if (GREEK_LEXICON[normalized]) {
      this.greekCache.set(normalized, GREEK_LEXICON[normalized]);
      return GREEK_LEXICON[normalized];
    }

    // Try to fetch from API
    try {
      const num = normalized.replace('G', '');
      const response = await axios.get(
        `https://bolls.life/api/dictionary/strongs_greek/${num}/`
      );

      if (response.data) {
        const word: GreekWord = {
          strongs: normalized,
          word: response.data.word || '',
          transliteration: response.data.transliteration || '',
          pronunciation: response.data.pronunciation || '',
          definition: response.data.definition || response.data.strongs_def || '',
          kjvUsage: response.data.kjv_def || '',
          derivation: response.data.derivation || '',
          occurrences: response.data.occurrences || 0,
        };
        this.greekCache.set(normalized, word);
        return word;
      }
    } catch (error) {
      console.error('Error fetching Greek word:', error);
    }

    return null;
  }

  async getHebrewWord(strongsNumber: string): Promise<HebrewWord | null> {
    // Normalize the Strong's number
    const normalized = strongsNumber.toUpperCase().startsWith('H')
      ? strongsNumber.toUpperCase()
      : `H${strongsNumber}`;

    // Check cache first
    if (this.hebrewCache.has(normalized)) {
      return this.hebrewCache.get(normalized)!;
    }

    // Check local lexicon
    if (HEBREW_LEXICON[normalized]) {
      this.hebrewCache.set(normalized, HEBREW_LEXICON[normalized]);
      return HEBREW_LEXICON[normalized];
    }

    // Try to fetch from API
    try {
      const num = normalized.replace('H', '');
      const response = await axios.get(
        `https://bolls.life/api/dictionary/strongs_hebrew/${num}/`
      );

      if (response.data) {
        const word: HebrewWord = {
          strongs: normalized,
          word: response.data.word || '',
          transliteration: response.data.transliteration || '',
          pronunciation: response.data.pronunciation || '',
          definition: response.data.definition || response.data.strongs_def || '',
          kjvUsage: response.data.kjv_def || '',
          derivation: response.data.derivation || '',
          occurrences: response.data.occurrences || 0,
        };
        this.hebrewCache.set(normalized, word);
        return word;
      }
    } catch (error) {
      console.error('Error fetching Hebrew word:', error);
    }

    return null;
  }

  async getInterlinear(book: string, chapter: number, verse: number): Promise<InterlinearVerse | null> {
    // Determine if OT or NT based on book
    const otBooks = ['GEN', 'EXO', 'LEV', 'NUM', 'DEU', 'JOS', 'JDG', 'RUT', '1SA', '2SA',
      '1KI', '2KI', '1CH', '2CH', 'EZR', 'NEH', 'EST', 'JOB', 'PSA', 'PRO',
      'ECC', 'SNG', 'ISA', 'JER', 'LAM', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO',
      'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL'];

    const isOT = otBooks.includes(book);
    const language = isOT ? 'hebrew' : 'greek';

    // Demo interlinear data for John 1:1
    if (book === 'JHN' && chapter === 1 && verse === 1) {
      return {
        book,
        chapter,
        verse,
        words: [
          { original: 'Ἐν', transliteration: 'En', strongs: 'G1722', morphology: 'PREP', english: 'In', language: 'greek' },
          { original: 'ἀρχῇ', transliteration: 'archē', strongs: 'G746', morphology: 'N-DSF', english: 'beginning', language: 'greek' },
          { original: 'ἦν', transliteration: 'ēn', strongs: 'G1510', morphology: 'V-IAI-3S', english: 'was', language: 'greek' },
          { original: 'ὁ', transliteration: 'ho', strongs: 'G3588', morphology: 'T-NSM', english: 'the', language: 'greek' },
          { original: 'λόγος', transliteration: 'logos', strongs: 'G3056', morphology: 'N-NSM', english: 'Word', language: 'greek' },
          { original: 'καὶ', transliteration: 'kai', strongs: 'G2532', morphology: 'CONJ', english: 'and', language: 'greek' },
          { original: 'ὁ', transliteration: 'ho', strongs: 'G3588', morphology: 'T-NSM', english: 'the', language: 'greek' },
          { original: 'λόγος', transliteration: 'logos', strongs: 'G3056', morphology: 'N-NSM', english: 'Word', language: 'greek' },
          { original: 'ἦν', transliteration: 'ēn', strongs: 'G1510', morphology: 'V-IAI-3S', english: 'was', language: 'greek' },
          { original: 'πρὸς', transliteration: 'pros', strongs: 'G4314', morphology: 'PREP', english: 'with', language: 'greek' },
          { original: 'τὸν', transliteration: 'ton', strongs: 'G3588', morphology: 'T-ASM', english: '-', language: 'greek' },
          { original: 'θεόν', transliteration: 'theon', strongs: 'G2316', morphology: 'N-ASM', english: 'God', language: 'greek' },
          { original: 'καὶ', transliteration: 'kai', strongs: 'G2532', morphology: 'CONJ', english: 'and', language: 'greek' },
          { original: 'θεὸς', transliteration: 'theos', strongs: 'G2316', morphology: 'N-NSM', english: 'God', language: 'greek' },
          { original: 'ἦν', transliteration: 'ēn', strongs: 'G1510', morphology: 'V-IAI-3S', english: 'was', language: 'greek' },
          { original: 'ὁ', transliteration: 'ho', strongs: 'G3588', morphology: 'T-NSM', english: 'the', language: 'greek' },
          { original: 'λόγος', transliteration: 'logos', strongs: 'G3056', morphology: 'N-NSM', english: 'Word', language: 'greek' },
        ],
      };
    }

    // Demo interlinear data for Genesis 1:1
    if (book === 'GEN' && chapter === 1 && verse === 1) {
      return {
        book,
        chapter,
        verse,
        words: [
          { original: 'בְּרֵאשִׁית', transliteration: 'bᵉrêʼshîyth', strongs: 'H7225', morphology: 'N-FS', english: 'In beginning', language: 'hebrew' },
          { original: 'בָּרָא', transliteration: 'bârâʼ', strongs: 'H1254', morphology: 'V-Qal-Perf-3MS', english: 'created', language: 'hebrew' },
          { original: 'אֱלֹהִים', transliteration: 'ʼĕlôhîym', strongs: 'H430', morphology: 'N-MP', english: 'God', language: 'hebrew' },
          { original: 'אֵת', transliteration: 'ʼêth', strongs: 'H853', morphology: 'DirObjM', english: '-', language: 'hebrew' },
          { original: 'הַשָּׁמַיִם', transliteration: 'hashshâmayim', strongs: 'H8064', morphology: 'D+N-MP', english: 'the heavens', language: 'hebrew' },
          { original: 'וְאֵת', transliteration: 'wᵉʼêth', strongs: 'H853', morphology: 'Conj+DirObjM', english: 'and', language: 'hebrew' },
          { original: 'הָאָרֶץ', transliteration: 'hâʼârets', strongs: 'H776', morphology: 'D+N-FS', english: 'the earth', language: 'hebrew' },
        ],
      };
    }

    // Return a placeholder for other verses
    return {
      book,
      chapter,
      verse,
      words: [
        {
          original: isOT ? 'עברית' : 'Ελληνικά',
          transliteration: isOT ? 'ivrit' : 'ellēnika',
          strongs: isOT ? 'H0000' : 'G0000',
          morphology: 'N',
          english: 'Interlinear data not available for this verse',
          language,
        },
      ],
    };
  }
}
