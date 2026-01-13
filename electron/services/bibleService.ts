import axios from 'axios';

export interface BibleBook {
  id: string;
  name: string;
  chapters: number;
  testament: 'OT' | 'NT';
}

export interface BibleVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  translation: string;
}

export interface BibleChapter {
  book: string;
  chapter: number;
  verses: BibleVerse[];
  translation: string;
}

export interface BibleTranslation {
  id: string;
  name: string;
  language: string;
  hasStrongs: boolean;
}

const BIBLE_BOOKS: BibleBook[] = [
  // Old Testament
  { id: 'GEN', name: 'Genesis', chapters: 50, testament: 'OT' },
  { id: 'EXO', name: 'Exodus', chapters: 40, testament: 'OT' },
  { id: 'LEV', name: 'Leviticus', chapters: 27, testament: 'OT' },
  { id: 'NUM', name: 'Numbers', chapters: 36, testament: 'OT' },
  { id: 'DEU', name: 'Deuteronomy', chapters: 34, testament: 'OT' },
  { id: 'JOS', name: 'Joshua', chapters: 24, testament: 'OT' },
  { id: 'JDG', name: 'Judges', chapters: 21, testament: 'OT' },
  { id: 'RUT', name: 'Ruth', chapters: 4, testament: 'OT' },
  { id: '1SA', name: '1 Samuel', chapters: 31, testament: 'OT' },
  { id: '2SA', name: '2 Samuel', chapters: 24, testament: 'OT' },
  { id: '1KI', name: '1 Kings', chapters: 22, testament: 'OT' },
  { id: '2KI', name: '2 Kings', chapters: 25, testament: 'OT' },
  { id: '1CH', name: '1 Chronicles', chapters: 29, testament: 'OT' },
  { id: '2CH', name: '2 Chronicles', chapters: 36, testament: 'OT' },
  { id: 'EZR', name: 'Ezra', chapters: 10, testament: 'OT' },
  { id: 'NEH', name: 'Nehemiah', chapters: 13, testament: 'OT' },
  { id: 'EST', name: 'Esther', chapters: 10, testament: 'OT' },
  { id: 'JOB', name: 'Job', chapters: 42, testament: 'OT' },
  { id: 'PSA', name: 'Psalms', chapters: 150, testament: 'OT' },
  { id: 'PRO', name: 'Proverbs', chapters: 31, testament: 'OT' },
  { id: 'ECC', name: 'Ecclesiastes', chapters: 12, testament: 'OT' },
  { id: 'SNG', name: 'Song of Solomon', chapters: 8, testament: 'OT' },
  { id: 'ISA', name: 'Isaiah', chapters: 66, testament: 'OT' },
  { id: 'JER', name: 'Jeremiah', chapters: 52, testament: 'OT' },
  { id: 'LAM', name: 'Lamentations', chapters: 5, testament: 'OT' },
  { id: 'EZK', name: 'Ezekiel', chapters: 48, testament: 'OT' },
  { id: 'DAN', name: 'Daniel', chapters: 12, testament: 'OT' },
  { id: 'HOS', name: 'Hosea', chapters: 14, testament: 'OT' },
  { id: 'JOL', name: 'Joel', chapters: 3, testament: 'OT' },
  { id: 'AMO', name: 'Amos', chapters: 9, testament: 'OT' },
  { id: 'OBA', name: 'Obadiah', chapters: 1, testament: 'OT' },
  { id: 'JON', name: 'Jonah', chapters: 4, testament: 'OT' },
  { id: 'MIC', name: 'Micah', chapters: 7, testament: 'OT' },
  { id: 'NAM', name: 'Nahum', chapters: 3, testament: 'OT' },
  { id: 'HAB', name: 'Habakkuk', chapters: 3, testament: 'OT' },
  { id: 'ZEP', name: 'Zephaniah', chapters: 3, testament: 'OT' },
  { id: 'HAG', name: 'Haggai', chapters: 2, testament: 'OT' },
  { id: 'ZEC', name: 'Zechariah', chapters: 14, testament: 'OT' },
  { id: 'MAL', name: 'Malachi', chapters: 4, testament: 'OT' },
  // New Testament
  { id: 'MAT', name: 'Matthew', chapters: 28, testament: 'NT' },
  { id: 'MRK', name: 'Mark', chapters: 16, testament: 'NT' },
  { id: 'LUK', name: 'Luke', chapters: 24, testament: 'NT' },
  { id: 'JHN', name: 'John', chapters: 21, testament: 'NT' },
  { id: 'ACT', name: 'Acts', chapters: 28, testament: 'NT' },
  { id: 'ROM', name: 'Romans', chapters: 16, testament: 'NT' },
  { id: '1CO', name: '1 Corinthians', chapters: 16, testament: 'NT' },
  { id: '2CO', name: '2 Corinthians', chapters: 13, testament: 'NT' },
  { id: 'GAL', name: 'Galatians', chapters: 6, testament: 'NT' },
  { id: 'EPH', name: 'Ephesians', chapters: 6, testament: 'NT' },
  { id: 'PHP', name: 'Philippians', chapters: 4, testament: 'NT' },
  { id: 'COL', name: 'Colossians', chapters: 4, testament: 'NT' },
  { id: '1TH', name: '1 Thessalonians', chapters: 5, testament: 'NT' },
  { id: '2TH', name: '2 Thessalonians', chapters: 3, testament: 'NT' },
  { id: '1TI', name: '1 Timothy', chapters: 6, testament: 'NT' },
  { id: '2TI', name: '2 Timothy', chapters: 4, testament: 'NT' },
  { id: 'TIT', name: 'Titus', chapters: 3, testament: 'NT' },
  { id: 'PHM', name: 'Philemon', chapters: 1, testament: 'NT' },
  { id: 'HEB', name: 'Hebrews', chapters: 13, testament: 'NT' },
  { id: 'JAS', name: 'James', chapters: 5, testament: 'NT' },
  { id: '1PE', name: '1 Peter', chapters: 5, testament: 'NT' },
  { id: '2PE', name: '2 Peter', chapters: 3, testament: 'NT' },
  { id: '1JN', name: '1 John', chapters: 5, testament: 'NT' },
  { id: '2JN', name: '2 John', chapters: 1, testament: 'NT' },
  { id: '3JN', name: '3 John', chapters: 1, testament: 'NT' },
  { id: 'JUD', name: 'Jude', chapters: 1, testament: 'NT' },
  { id: 'REV', name: 'Revelation', chapters: 22, testament: 'NT' },
];

const TRANSLATIONS: BibleTranslation[] = [
  { id: 'KJV', name: 'King James Version', language: 'en', hasStrongs: true },
  { id: 'WEB', name: 'World English Bible', language: 'en', hasStrongs: false },
  { id: 'ASV', name: 'American Standard Version', language: 'en', hasStrongs: false },
  { id: 'YLT', name: "Young's Literal Translation", language: 'en', hasStrongs: false },
];

// Mapping for bolls.life API
const BOLLS_TRANSLATION_MAP: Record<string, string> = {
  'KJV': 'KJV',
  'WEB': 'WEB',
  'ASV': 'ASV',
  'YLT': 'YLT',
};

const BOLLS_BOOK_MAP: Record<string, number> = {
  'GEN': 1, 'EXO': 2, 'LEV': 3, 'NUM': 4, 'DEU': 5, 'JOS': 6, 'JDG': 7, 'RUT': 8,
  '1SA': 9, '2SA': 10, '1KI': 11, '2KI': 12, '1CH': 13, '2CH': 14, 'EZR': 15, 'NEH': 16,
  'EST': 17, 'JOB': 18, 'PSA': 19, 'PRO': 20, 'ECC': 21, 'SNG': 22, 'ISA': 23, 'JER': 24,
  'LAM': 25, 'EZK': 26, 'DAN': 27, 'HOS': 28, 'JOL': 29, 'AMO': 30, 'OBA': 31, 'JON': 32,
  'MIC': 33, 'NAM': 34, 'HAB': 35, 'ZEP': 36, 'HAG': 37, 'ZEC': 38, 'MAL': 39,
  'MAT': 40, 'MRK': 41, 'LUK': 42, 'JHN': 43, 'ACT': 44, 'ROM': 45, '1CO': 46, '2CO': 47,
  'GAL': 48, 'EPH': 49, 'PHP': 50, 'COL': 51, '1TH': 52, '2TH': 53, '1TI': 54, '2TI': 55,
  'TIT': 56, 'PHM': 57, 'HEB': 58, 'JAS': 59, '1PE': 60, '2PE': 61, '1JN': 62, '2JN': 63,
  '3JN': 64, 'JUD': 65, 'REV': 66,
};

export class BibleService {
  private cache: Map<string, BibleChapter> = new Map();

  getBooks(): BibleBook[] {
    return BIBLE_BOOKS;
  }

  getTranslations(): BibleTranslation[] {
    return TRANSLATIONS;
  }

  async getChapter(bookId: string, chapter: number, translation: string): Promise<BibleChapter> {
    const cacheKey = `${bookId}-${chapter}-${translation}`;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    const book = BIBLE_BOOKS.find(b => b.id === bookId);
    if (!book) {
      throw new Error(`Book not found: ${bookId}`);
    }

    try {
      const bollsTranslation = BOLLS_TRANSLATION_MAP[translation] || 'KJV';
      const bookNum = BOLLS_BOOK_MAP[bookId];

      const response = await axios.get(
        `https://bolls.life/get-chapter/${bollsTranslation}/${bookNum}/${chapter}/`
      );

      const verses: BibleVerse[] = response.data.map((v: { verse: number; text: string }) => ({
        book: bookId,
        chapter,
        verse: v.verse,
        text: v.text,
        translation,
      }));

      const result: BibleChapter = {
        book: bookId,
        chapter,
        verses,
        translation,
      };

      this.cache.set(cacheKey, result);
      return result;
    } catch (error) {
      console.error('Error fetching chapter:', error);
      // Return fallback data
      return {
        book: bookId,
        chapter,
        verses: [{
          book: bookId,
          chapter,
          verse: 1,
          text: 'Unable to load chapter. Please check your internet connection.',
          translation,
        }],
        translation,
      };
    }
  }

  async getVerse(bookId: string, chapter: number, verse: number, translation: string): Promise<BibleVerse> {
    const chapterData = await this.getChapter(bookId, chapter, translation);
    const verseData = chapterData.verses.find(v => v.verse === verse);

    if (!verseData) {
      throw new Error(`Verse not found: ${bookId} ${chapter}:${verse}`);
    }

    return verseData;
  }

  async search(query: string, translation: string): Promise<BibleVerse[]> {
    try {
      const bollsTranslation = BOLLS_TRANSLATION_MAP[translation] || 'KJV';
      const response = await axios.get(
        `https://bolls.life/search/${bollsTranslation}/`,
        { params: { search: query } }
      );

      return response.data.map((result: { book: number; chapter: number; verse: number; text: string }) => {
        const bookEntry = Object.entries(BOLLS_BOOK_MAP).find(([, num]) => num === result.book);
        const bookId = bookEntry ? bookEntry[0] : 'GEN';

        return {
          book: bookId,
          chapter: result.chapter,
          verse: result.verse,
          text: result.text,
          translation,
        };
      });
    } catch (error) {
      console.error('Search error:', error);
      return [];
    }
  }
}
