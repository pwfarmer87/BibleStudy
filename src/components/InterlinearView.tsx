import { useState, useEffect } from 'react';
import type { InterlinearVerse, InterlinearWord } from '../types';

interface InterlinearViewProps {
  book: string;
  chapter: number;
  verse: number;
  onStrongsClick: (strongsNumber: string) => void;
}

// Demo interlinear data
const DEMO_INTERLINEAR: Record<string, Record<number, Record<number, InterlinearWord[]>>> = {
  'JHN': {
    1: {
      1: [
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
    },
  },
  'GEN': {
    1: {
      1: [
        { original: 'בְּרֵאשִׁית', transliteration: 'bᵉrêʼshîyth', strongs: 'H7225', morphology: 'N-FS', english: 'In beginning', language: 'hebrew' },
        { original: 'בָּרָא', transliteration: 'bârâʼ', strongs: 'H1254', morphology: 'V-Qal-Perf-3MS', english: 'created', language: 'hebrew' },
        { original: 'אֱלֹהִים', transliteration: 'ʼĕlôhîym', strongs: 'H430', morphology: 'N-MP', english: 'God', language: 'hebrew' },
        { original: 'אֵת', transliteration: 'ʼêth', strongs: 'H853', morphology: 'DirObjM', english: '-', language: 'hebrew' },
        { original: 'הַשָּׁמַיִם', transliteration: 'hashshâmayim', strongs: 'H8064', morphology: 'D+N-MP', english: 'the heavens', language: 'hebrew' },
        { original: 'וְאֵת', transliteration: 'wᵉʼêth', strongs: 'H853', morphology: 'Conj+DirObjM', english: 'and', language: 'hebrew' },
        { original: 'הָאָרֶץ', transliteration: 'hâʼârets', strongs: 'H776', morphology: 'D+N-FS', english: 'the earth', language: 'hebrew' },
      ],
    },
  },
};

const BOOK_NAME_MAP: Record<string, string> = {
  'GEN': 'Genesis', 'JHN': 'John', 'PSA': 'Psalms', 'ROM': 'Romans',
  'MAT': 'Matthew', 'MRK': 'Mark', 'LUK': 'Luke', 'ACT': 'Acts',
};

export function InterlinearView({ book, chapter, verse, onStrongsClick }: InterlinearViewProps) {
  const [interlinear, setInterlinear] = useState<InterlinearVerse | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedVerseNum, setSelectedVerseNum] = useState(verse);

  useEffect(() => {
    setSelectedVerseNum(verse);
  }, [verse]);

  useEffect(() => {
    loadInterlinear();
  }, [book, chapter, selectedVerseNum]);

  const loadInterlinear = async () => {
    setLoading(true);

    try {
      if (window.electronAPI) {
        const data = await window.electronAPI.lexicon.getInterlinear(book, chapter, selectedVerseNum);
        setInterlinear(data);
      } else {
        // Demo mode
        const demoWords = DEMO_INTERLINEAR[book]?.[chapter]?.[selectedVerseNum];

        if (demoWords) {
          setInterlinear({
            book,
            chapter,
            verse: selectedVerseNum,
            words: demoWords,
          });
        } else {
          // Return placeholder for unavailable verses
          const isOT = ['GEN', 'EXO', 'LEV', 'NUM', 'DEU', 'JOS', 'JDG', 'RUT', '1SA', '2SA',
            '1KI', '2KI', '1CH', '2CH', 'EZR', 'NEH', 'EST', 'JOB', 'PSA', 'PRO',
            'ECC', 'SNG', 'ISA', 'JER', 'LAM', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO',
            'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL'].includes(book);

          setInterlinear({
            book,
            chapter,
            verse: selectedVerseNum,
            words: [{
              original: isOT ? 'עברית' : 'Ελληνικά',
              transliteration: isOT ? 'ivrit' : 'ellēnika',
              strongs: isOT ? 'H0000' : 'G0000',
              morphology: 'N',
              english: 'Interlinear data available for John 1:1 and Genesis 1:1',
              language: isOT ? 'hebrew' : 'greek',
            }],
          });
        }
      }
    } catch (error) {
      console.error('Error loading interlinear:', error);
    } finally {
      setLoading(false);
    }
  };

  const isHebrew = interlinear?.words[0]?.language === 'hebrew';

  if (loading) {
    return (
      <div className="p-4 flex items-center justify-center">
        <div className="text-scripture-600">Loading interlinear...</div>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Verse Selector */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-scripture-700 mb-1">
          Select Verse
        </label>
        <div className="flex items-center gap-2">
          <span className="text-scripture-600">{BOOK_NAME_MAP[book] || book} {chapter}:</span>
          <input
            type="number"
            min={1}
            value={selectedVerseNum}
            onChange={(e) => setSelectedVerseNum(parseInt(e.target.value) || 1)}
            className="w-20 px-3 py-2 rounded-md border border-scripture-300 text-sm
                       focus:outline-none focus:ring-2 focus:ring-scripture-500"
          />
        </div>
        <p className="text-xs text-scripture-500 mt-1">
          Try: John 1:1 or Genesis 1:1 for demo interlinear data
        </p>
      </div>

      {/* Reference */}
      <div className="mb-4 pb-3 border-b border-scripture-200">
        <h3 className="text-lg font-semibold text-scripture-800">
          {BOOK_NAME_MAP[book] || book} {chapter}:{selectedVerseNum}
        </h3>
        <p className="text-sm text-scripture-600">
          {isHebrew ? 'Hebrew (Old Testament)' : 'Greek (New Testament)'}
        </p>
      </div>

      {/* Interlinear Display */}
      {interlinear && interlinear.words.length > 0 ? (
        <div className={`flex flex-wrap gap-2 ${isHebrew ? 'flex-row-reverse' : ''}`}>
          {interlinear.words.map((word, index) => (
            <div
              key={index}
              onClick={() => word.strongs !== 'H0000' && word.strongs !== 'G0000' && onStrongsClick(word.strongs)}
              className="interlinear-word"
            >
              <span
                className={
                  word.language === 'hebrew'
                    ? 'interlinear-original-hebrew'
                    : 'interlinear-original-greek'
                }
              >
                {word.original}
              </span>
              <span className="interlinear-transliteration">{word.transliteration}</span>
              <span className="interlinear-strongs">{word.strongs}</span>
              <span className="interlinear-english">{word.english}</span>
              <span className="text-xs text-scripture-400">{word.morphology}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-scripture-500">
          <p>No interlinear data available for this verse.</p>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-scripture-200">
        <h4 className="text-sm font-semibold text-scripture-700 mb-2">Reading Guide</h4>
        <div className="text-xs text-scripture-600 space-y-1">
          <p><strong>Line 1:</strong> Original {isHebrew ? 'Hebrew' : 'Greek'} text</p>
          <p><strong>Line 2:</strong> Transliteration (pronunciation guide)</p>
          <p><strong>Line 3:</strong> Strong's number (click for definition)</p>
          <p><strong>Line 4:</strong> English translation</p>
          <p><strong>Line 5:</strong> Morphology (grammar code)</p>
        </div>
      </div>
    </div>
  );
}
