import { useState } from 'react';
import type { BibleVerse } from '../types';

interface SearchPanelProps {
  translation: string;
  onResultClick: (book: string, chapter: number, verse: number) => void;
}

const BOOK_NAME_MAP: Record<string, string> = {
  'GEN': 'Genesis', 'EXO': 'Exodus', 'LEV': 'Leviticus', 'NUM': 'Numbers',
  'DEU': 'Deuteronomy', 'JOS': 'Joshua', 'JDG': 'Judges', 'RUT': 'Ruth',
  '1SA': '1 Samuel', '2SA': '2 Samuel', '1KI': '1 Kings', '2KI': '2 Kings',
  '1CH': '1 Chronicles', '2CH': '2 Chronicles', 'EZR': 'Ezra', 'NEH': 'Nehemiah',
  'EST': 'Esther', 'JOB': 'Job', 'PSA': 'Psalms', 'PRO': 'Proverbs',
  'ECC': 'Ecclesiastes', 'SNG': 'Song of Solomon', 'ISA': 'Isaiah', 'JER': 'Jeremiah',
  'LAM': 'Lamentations', 'EZK': 'Ezekiel', 'DAN': 'Daniel', 'HOS': 'Hosea',
  'JOL': 'Joel', 'AMO': 'Amos', 'OBA': 'Obadiah', 'JON': 'Jonah',
  'MIC': 'Micah', 'NAM': 'Nahum', 'HAB': 'Habakkuk', 'ZEP': 'Zephaniah',
  'HAG': 'Haggai', 'ZEC': 'Zechariah', 'MAL': 'Malachi',
  'MAT': 'Matthew', 'MRK': 'Mark', 'LUK': 'Luke', 'JHN': 'John',
  'ACT': 'Acts', 'ROM': 'Romans', '1CO': '1 Corinthians', '2CO': '2 Corinthians',
  'GAL': 'Galatians', 'EPH': 'Ephesians', 'PHP': 'Philippians', 'COL': 'Colossians',
  '1TH': '1 Thessalonians', '2TH': '2 Thessalonians', '1TI': '1 Timothy', '2TI': '2 Timothy',
  'TIT': 'Titus', 'PHM': 'Philemon', 'HEB': 'Hebrews', 'JAS': 'James',
  '1PE': '1 Peter', '2PE': '2 Peter', '1JN': '1 John', '2JN': '2 John',
  '3JN': '3 John', 'JUD': 'Jude', 'REV': 'Revelation',
};

// Demo search results
const DEMO_SEARCH_DB: BibleVerse[] = [
  { book: 'JHN', chapter: 3, verse: 16, text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.', translation: 'KJV' },
  { book: 'JHN', chapter: 1, verse: 1, text: 'In the beginning was the Word, and the Word was with God, and the Word was God.', translation: 'KJV' },
  { book: 'ROM', chapter: 8, verse: 28, text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.', translation: 'KJV' },
  { book: 'PSA', chapter: 23, verse: 1, text: 'The LORD is my shepherd; I shall not want.', translation: 'KJV' },
  { book: 'GEN', chapter: 1, verse: 1, text: 'In the beginning God created the heaven and the earth.', translation: 'KJV' },
  { book: 'JHN', chapter: 14, verse: 6, text: 'Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.', translation: 'KJV' },
  { book: 'ROM', chapter: 3, verse: 23, text: 'For all have sinned, and come short of the glory of God;', translation: 'KJV' },
  { book: 'EPH', chapter: 2, verse: 8, text: 'For by grace are ye saved through faith; and that not of yourselves: it is the gift of God:', translation: 'KJV' },
  { book: 'PHP', chapter: 4, verse: 13, text: 'I can do all things through Christ which strengtheneth me.', translation: 'KJV' },
  { book: 'JER', chapter: 29, verse: 11, text: 'For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.', translation: 'KJV' },
  { book: 'ISA', chapter: 40, verse: 31, text: 'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.', translation: 'KJV' },
  { book: 'PRO', chapter: 3, verse: 5, text: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.', translation: 'KJV' },
  { book: 'MAT', chapter: 28, verse: 19, text: 'Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:', translation: 'KJV' },
  { book: '1CO', chapter: 13, verse: 4, text: 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,', translation: 'KJV' },
  { book: 'HEB', chapter: 11, verse: 1, text: 'Now faith is the substance of things hoped for, the evidence of things not seen.', translation: 'KJV' },
];

export function SearchPanel({ translation, onResultClick }: SearchPanelProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<BibleVerse[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setHasSearched(true);

    try {
      if (window.electronAPI) {
        const data = await window.electronAPI.bible.search(query, translation);
        setResults(data);
      } else {
        // Demo search - simple substring match
        const lowerQuery = query.toLowerCase();
        const matched = DEMO_SEARCH_DB.filter(verse =>
          verse.text.toLowerCase().includes(lowerQuery)
        );
        setResults(matched);
      }
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const highlightMatch = (text: string, searchQuery: string) => {
    if (!searchQuery.trim()) return text;

    const regex = new RegExp(`(${searchQuery})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="search-highlight">{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="p-4">
      {/* Search Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-scripture-700 mb-1">
          Search the Bible
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Enter search term..."
            className="flex-1 px-3 py-2 rounded-md border border-scripture-300 text-sm
                       focus:outline-none focus:ring-2 focus:ring-scripture-500"
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="btn btn-primary text-sm"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        <p className="text-xs text-scripture-500 mt-1">
          Try: "love", "faith", "beginning", "shepherd"
        </p>
      </div>

      {/* Translation Info */}
      <div className="mb-4 text-sm text-scripture-600">
        Searching in: <strong>{translation}</strong>
      </div>

      {/* Results */}
      <div className="border border-scripture-200 rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-scripture-500">
            <svg className="animate-spin h-6 w-6 mx-auto mb-2" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Searching...
          </div>
        ) : results.length > 0 ? (
          <div className="max-h-96 overflow-auto">
            <div className="px-3 py-2 bg-scripture-100 border-b border-scripture-200 text-sm text-scripture-600">
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </div>
            {results.map((verse, index) => (
              <div
                key={`${verse.book}-${verse.chapter}-${verse.verse}-${index}`}
                onClick={() => onResultClick(verse.book, verse.chapter, verse.verse)}
                className="search-result"
              >
                <div className="font-medium text-scripture-700 text-sm mb-1">
                  {BOOK_NAME_MAP[verse.book] || verse.book} {verse.chapter}:{verse.verse}
                </div>
                <div className="text-scripture-600 text-sm leading-relaxed">
                  {highlightMatch(verse.text, query)}
                </div>
              </div>
            ))}
          </div>
        ) : hasSearched ? (
          <div className="p-8 text-center text-scripture-500">
            <svg className="w-12 h-12 mx-auto mb-3 text-scripture-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p>No results found for "{query}"</p>
            <p className="text-xs mt-2">Try different keywords or check your spelling</p>
          </div>
        ) : (
          <div className="p-8 text-center text-scripture-500">
            <svg className="w-12 h-12 mx-auto mb-3 text-scripture-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p>Enter a search term to find verses</p>
          </div>
        )}
      </div>

      {/* Search Tips */}
      <div className="mt-4 p-3 bg-scripture-100 rounded-lg">
        <h4 className="text-sm font-semibold text-scripture-700 mb-2">Search Tips</h4>
        <ul className="text-xs text-scripture-600 space-y-1">
          <li>Search for keywords like "love", "grace", "salvation"</li>
          <li>Search for names like "Jesus", "David", "Moses"</li>
          <li>Search for phrases by entering multiple words</li>
          <li>Click on any result to navigate to that verse</li>
        </ul>
      </div>
    </div>
  );
}
