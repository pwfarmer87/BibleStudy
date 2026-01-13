import { useState } from 'react';
import type { GreekWord, HebrewWord } from '../types';

interface LexiconPanelProps {
  word: GreekWord | HebrewWord | null;
  onStrongsClick: (strongsNumber: string) => void;
}

// Demo Greek words
const DEMO_GREEK_WORDS: Record<string, GreekWord> = {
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
};

const DEMO_HEBREW_WORDS: Record<string, HebrewWord> = {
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
};

export function LexiconPanel({ word, onStrongsClick }: LexiconPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResult, setSearchResult] = useState<GreekWord | HebrewWord | null>(null);

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;

    const normalized = searchTerm.toUpperCase();

    if (window.electronAPI) {
      const isGreek = normalized.startsWith('G') || !normalized.startsWith('H');
      const result = isGreek
        ? await window.electronAPI.lexicon.getGreekWord(normalized)
        : await window.electronAPI.lexicon.getHebrewWord(normalized);
      setSearchResult(result);
    } else {
      // Demo mode
      if (DEMO_GREEK_WORDS[normalized]) {
        setSearchResult(DEMO_GREEK_WORDS[normalized]);
      } else if (DEMO_HEBREW_WORDS[normalized]) {
        setSearchResult(DEMO_HEBREW_WORDS[normalized]);
      } else {
        setSearchResult(null);
      }
    }
  };

  const displayWord = word || searchResult;
  const isHebrew = displayWord?.strongs.startsWith('H');

  return (
    <div className="p-4">
      {/* Search */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-scripture-700 mb-1">
          Strong's Number Lookup
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="e.g., G3056 or H430"
            className="flex-1 px-3 py-2 rounded-md border border-scripture-300 text-sm
                       focus:outline-none focus:ring-2 focus:ring-scripture-500"
          />
          <button onClick={handleSearch} className="btn btn-primary text-sm">
            Search
          </button>
        </div>
        <p className="text-xs text-scripture-500 mt-1">
          Try: G3056 (logos), G26 (agape), H430 (elohim), H3068 (YHWH)
        </p>
      </div>

      {/* Word Display */}
      {displayWord ? (
        <div className="lexicon-entry">
          <div className={`lexicon-word ${isHebrew ? 'lexicon-word-hebrew' : 'lexicon-word-greek'}`}>
            {displayWord.word}
          </div>

          <div className="mb-3">
            <span className="text-sm font-medium text-scripture-600">
              {displayWord.strongs}
            </span>
            <span className="text-scripture-400 mx-2">|</span>
            <span className="italic text-scripture-600">{displayWord.transliteration}</span>
          </div>

          <div className="mb-3">
            <span className="text-sm text-scripture-500">Pronunciation: </span>
            <span className="text-scripture-700">{displayWord.pronunciation}</span>
          </div>

          <div className="mb-4">
            <h4 className="text-sm font-semibold text-scripture-700 mb-1">Definition</h4>
            <p className="text-scripture-800 leading-relaxed">{displayWord.definition}</p>
          </div>

          <div className="mb-3">
            <h4 className="text-sm font-semibold text-scripture-700 mb-1">KJV Usage</h4>
            <p className="text-scripture-600 text-sm">{displayWord.kjvUsage}</p>
          </div>

          {displayWord.derivation && (
            <div className="mb-3">
              <h4 className="text-sm font-semibold text-scripture-700 mb-1">Derivation</h4>
              <p className="text-scripture-600 text-sm">
                {displayWord.derivation.split(/([GH]\d+)/g).map((part, i) => {
                  if (/^[GH]\d+$/.test(part)) {
                    return (
                      <button
                        key={i}
                        onClick={() => onStrongsClick(part)}
                        className="text-accent-greek hover:underline"
                      >
                        {part}
                      </button>
                    );
                  }
                  return part;
                })}
              </p>
            </div>
          )}

          <div className="pt-3 border-t border-scripture-200">
            <span className="text-sm text-scripture-500">
              Occurrences in KJV: <strong>{displayWord.occurrences}</strong>
            </span>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-scripture-500">
          <svg className="w-12 h-12 mx-auto mb-3 text-scripture-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <p className="mb-2">No word selected</p>
          <p className="text-sm">
            Search for a Strong's number above or click a word in the interlinear view.
          </p>
        </div>
      )}
    </div>
  );
}
