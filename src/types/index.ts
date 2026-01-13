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

export interface CommentaryEntry {
  book: string;
  chapter: number;
  verse?: number;
  author: string;
  title: string;
  content: string;
}

export interface SearchResult {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  translation: string;
}

// Electron API interface
export interface ElectronAPI {
  bible: {
    getBooks: () => Promise<BibleBook[]>;
    getChapter: (book: string, chapter: number, translation: string) => Promise<BibleChapter>;
    getVerse: (book: string, chapter: number, verse: number, translation: string) => Promise<BibleVerse>;
    search: (query: string, translation: string) => Promise<BibleVerse[]>;
    getTranslations: () => Promise<BibleTranslation[]>;
  };
  lexicon: {
    getGreekWord: (strongsNumber: string) => Promise<GreekWord | null>;
    getHebrewWord: (strongsNumber: string) => Promise<HebrewWord | null>;
    getInterlinear: (book: string, chapter: number, verse: number) => Promise<InterlinearVerse | null>;
  };
  commentary: {
    getMatthewHenry: (book: string, chapter: number) => Promise<CommentaryEntry | null>;
    getMatthewHenryVerse: (book: string, chapter: number, verse: number) => Promise<CommentaryEntry | null>;
  };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
