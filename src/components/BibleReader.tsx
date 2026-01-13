import { useState, useEffect } from 'react';
import type { BibleChapter, BibleVerse } from '../types';

interface BibleReaderProps {
  book: string;
  chapter: number;
  translation: string;
  selectedVerse: number | null;
  onVerseSelect: (verse: number) => void;
  onStrongsClick: (strongsNumber: string) => void;
}

// Demo data for development without Electron
const DEMO_CHAPTERS: Record<string, Record<number, BibleVerse[]>> = {
  'JHN': {
    1: [
      { book: 'JHN', chapter: 1, verse: 1, text: 'In the beginning was the Word, and the Word was with God, and the Word was God.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 2, text: 'The same was in the beginning with God.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 3, text: 'All things were made by him; and without him was not any thing made that was made.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 4, text: 'In him was life; and the life was the light of men.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 5, text: 'And the light shineth in darkness; and the darkness comprehended it not.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 6, text: 'There was a man sent from God, whose name was John.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 7, text: 'The same came for a witness, to bear witness of the Light, that all men through him might believe.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 8, text: 'He was not that Light, but was sent to bear witness of that Light.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 9, text: 'That was the true Light, which lighteth every man that cometh into the world.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 10, text: 'He was in the world, and the world was made by him, and the world knew him not.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 11, text: 'He came unto his own, and his own received him not.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 12, text: 'But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name:', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 13, text: 'Which were born, not of blood, nor of the will of the flesh, nor of the will of man, but of God.', translation: 'KJV' },
      { book: 'JHN', chapter: 1, verse: 14, text: 'And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.', translation: 'KJV' },
    ],
    3: [
      { book: 'JHN', chapter: 3, verse: 1, text: 'There was a man of the Pharisees, named Nicodemus, a ruler of the Jews:', translation: 'KJV' },
      { book: 'JHN', chapter: 3, verse: 2, text: 'The same came to Jesus by night, and said unto him, Rabbi, we know that thou art a teacher come from God: for no man can do these miracles that thou doest, except God be with him.', translation: 'KJV' },
      { book: 'JHN', chapter: 3, verse: 3, text: 'Jesus answered and said unto him, Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God.', translation: 'KJV' },
      { book: 'JHN', chapter: 3, verse: 16, text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.', translation: 'KJV' },
      { book: 'JHN', chapter: 3, verse: 17, text: 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.', translation: 'KJV' },
    ],
  },
  'GEN': {
    1: [
      { book: 'GEN', chapter: 1, verse: 1, text: 'In the beginning God created the heaven and the earth.', translation: 'KJV' },
      { book: 'GEN', chapter: 1, verse: 2, text: 'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.', translation: 'KJV' },
      { book: 'GEN', chapter: 1, verse: 3, text: 'And God said, Let there be light: and there was light.', translation: 'KJV' },
      { book: 'GEN', chapter: 1, verse: 4, text: 'And God saw the light, that it was good: and God divided the light from the darkness.', translation: 'KJV' },
      { book: 'GEN', chapter: 1, verse: 5, text: 'And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.', translation: 'KJV' },
    ],
  },
  'PSA': {
    23: [
      { book: 'PSA', chapter: 23, verse: 1, text: 'The LORD is my shepherd; I shall not want.', translation: 'KJV' },
      { book: 'PSA', chapter: 23, verse: 2, text: 'He maketh me to lie down in green pastures: he leadeth me beside the still waters.', translation: 'KJV' },
      { book: 'PSA', chapter: 23, verse: 3, text: 'He restoreth my soul: he leadeth me in the paths of righteousness for his name\'s sake.', translation: 'KJV' },
      { book: 'PSA', chapter: 23, verse: 4, text: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.', translation: 'KJV' },
      { book: 'PSA', chapter: 23, verse: 5, text: 'Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.', translation: 'KJV' },
      { book: 'PSA', chapter: 23, verse: 6, text: 'Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.', translation: 'KJV' },
    ],
  },
  'ROM': {
    8: [
      { book: 'ROM', chapter: 8, verse: 1, text: 'There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.', translation: 'KJV' },
      { book: 'ROM', chapter: 8, verse: 28, text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.', translation: 'KJV' },
      { book: 'ROM', chapter: 8, verse: 37, text: 'Nay, in all these things we are more than conquerors through him that loved us.', translation: 'KJV' },
      { book: 'ROM', chapter: 8, verse: 38, text: 'For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,', translation: 'KJV' },
      { book: 'ROM', chapter: 8, verse: 39, text: 'Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.', translation: 'KJV' },
    ],
  },
};

export function BibleReader({
  book,
  chapter,
  translation,
  selectedVerse,
  onVerseSelect,
}: BibleReaderProps) {
  const [chapterData, setChapterData] = useState<BibleChapter | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadChapter();
  }, [book, chapter, translation]);

  const loadChapter = async () => {
    setLoading(true);
    setError(null);

    try {
      if (window.electronAPI) {
        const data = await window.electronAPI.bible.getChapter(book, chapter, translation);
        setChapterData(data);
      } else {
        // Demo mode
        const demoVerses = DEMO_CHAPTERS[book]?.[chapter];
        if (demoVerses) {
          setChapterData({
            book,
            chapter,
            verses: demoVerses,
            translation,
          });
        } else {
          setChapterData({
            book,
            chapter,
            verses: [
              { book, chapter, verse: 1, text: 'Sample verse text for demonstration purposes.', translation },
            ],
            translation,
          });
        }
      }
    } catch (err) {
      setError('Failed to load chapter. Please try again.');
      console.error('Error loading chapter:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-scripture-600">
          <svg className="animate-spin h-8 w-8 mx-auto mb-2" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-2">{error}</p>
          <button onClick={loadChapter} className="btn btn-primary">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="max-w-3xl mx-auto">
        {chapterData?.verses.map(verse => (
          <span
            key={verse.verse}
            onClick={() => onVerseSelect(verse.verse)}
            className={`cursor-pointer inline transition-colors ${
              selectedVerse === verse.verse
                ? 'bg-yellow-100 rounded'
                : 'hover:bg-scripture-100'
            }`}
          >
            <sup className="verse-number">{verse.verse}</sup>
            <span className="verse-text">{verse.text} </span>
          </span>
        ))}
      </div>
    </div>
  );
}
