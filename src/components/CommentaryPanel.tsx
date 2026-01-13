import { useState, useEffect } from 'react';
import type { CommentaryEntry } from '../types';

interface CommentaryPanelProps {
  book: string;
  chapter: number;
  verse: number | null;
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

// Demo commentary for development
const DEMO_COMMENTARY: Record<string, Record<number, string>> = {
  'JHN': {
    1: `<h2>John 1 - Commentary by Matthew Henry</h2>
<h3>The Deity of Christ (vv. 1-5)</h3>
<p>"In the beginning was the Word." This chapter begins with the eternity and deity of Christ. The Word was from eternity; He was in the beginning. The Word was with God, having a personal distinction from the Father; and the Word was God, being of the same divine essence.</p>

<p>All things were made by Him. Creation proves His deity. He was not made, but He made all things. In Him was life, and the life was the light of men. Christ is the fountain of life to all creatures, and especially of spiritual life to men. He is the light of the world; by Him we are guided and enlightened.</p>

<h3>The Witness of John the Baptist (vv. 6-14)</h3>
<p>John came as a witness, to bear witness of the Light. He was not that Light, but was sent to bear witness of that Light. The true Light was coming into the world, which lights every man. Christ is the true Light, the Light of lights.</p>

<p>"The Word was made flesh, and dwelt among us." Here is the incarnation: the Word, who was God, became man and lived among us, full of grace and truth.</p>`,
    3: `<h2>John 3 - Commentary by Matthew Henry</h2>
<h3>Nicodemus and the New Birth (vv. 1-21)</h3>
<p>Nicodemus came to Jesus by night, acknowledging Him as a teacher come from God. Jesus immediately directed him to the necessity of the new birth: "Except a man be born again, he cannot see the kingdom of God."</p>

<p><strong>"For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."</strong> This is the most famous verse in all of Scripture. God's love is the source of our salvation. Christ is the gift of that love. Faith is the means by which we receive this gift. Eternal life is the result.</p>`,
  },
  'GEN': {
    1: `<h2>Genesis 1 - Commentary by Matthew Henry</h2>
<h3>The Creation (vv. 1-2)</h3>
<p>The first verse of the Bible gives us a satisfying and useful account of the origin of the earth and the heavens. The faith of humble Christians understands this better than the fancy of the most learned men.</p>

<p>The earth was without form, and void. The Spirit of God was moving upon the face of the waters, bringing order out of chaos.</p>

<h3>The Six Days of Creation (vv. 3-31)</h3>
<p><strong>First Day - Light:</strong> God commanded the light to shine, and it shone. God saw the light, that it was good.</p>
<p><strong>Sixth Day - Man:</strong> God said, Let us make man in our image. Man was made in God's image, a spirit, and therefore eternal and immortal.</p>`,
  },
  'PSA': {
    23: `<h2>Psalm 23 - Commentary by Matthew Henry</h2>
<h3>The Lord as Shepherd (vv. 1-3)</h3>
<p>"The LORD is my shepherd; I shall not want." David represents God under this character, which is so expressive of His tender care of His people.</p>

<h3>The Lord as Guide (vv. 4-6)</h3>
<p>"Yea, though I walk through the valley of the shadow of death, I will fear no evil." Death is here called a valley, deep indeed, and dark; but it is but a valley, a way through to something better.</p>

<p>"Surely goodness and mercy shall follow me all the days of my life." This is the confidence of faith. Those who have the Lord for their shepherd shall dwell in His house eternally.</p>`,
  },
  'ROM': {
    8: `<h2>Romans 8 - Commentary by Matthew Henry</h2>
<h3>Life in the Spirit (vv. 1-11)</h3>
<p>"There is therefore now no condemnation to them which are in Christ Jesus." This is the triumphant conclusion of the previous arguments. Those who are in Christ are free from condemnation.</p>

<h3>More Than Conquerors (vv. 31-39)</h3>
<p>"If God be for us, who can be against us?" This is the language of triumph.</p>

<p>"For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord."</p>`,
  },
};

export function CommentaryPanel({ book, chapter, verse }: CommentaryPanelProps) {
  const [commentary, setCommentary] = useState<CommentaryEntry | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCommentary();
  }, [book, chapter]);

  const loadCommentary = async () => {
    setLoading(true);

    try {
      if (window.electronAPI) {
        const data = await window.electronAPI.commentary.getMatthewHenry(book, chapter);
        setCommentary(data);
      } else {
        // Demo mode
        const demoContent = DEMO_COMMENTARY[book]?.[chapter];
        const bookName = BOOK_NAME_MAP[book] || book;

        if (demoContent) {
          setCommentary({
            book,
            chapter,
            author: 'Matthew Henry',
            title: `${bookName} ${chapter} Commentary`,
            content: demoContent,
          });
        } else {
          setCommentary({
            book,
            chapter,
            author: 'Matthew Henry',
            title: `${bookName} ${chapter} Commentary`,
            content: `<h2>${bookName} ${chapter}</h2>
<p>Matthew Henry's Complete Commentary on this chapter provides verse-by-verse exposition of the Scripture text, practical applications for Christian living, and cross-references to related passages.</p>

<p>Matthew Henry (1662-1714) was a Welsh Nonconformist minister and author, best known for his comprehensive Bible commentary. His work remains one of the most widely read and respected Bible commentaries ever written.</p>

<p><em>Full commentary content is available in the complete edition.</em></p>`,
          });
        }
      }
    } catch (error) {
      console.error('Error loading commentary:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 flex items-center justify-center">
        <div className="text-scripture-600">Loading commentary...</div>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Header */}
      <div className="mb-4 pb-3 border-b border-scripture-200">
        <h3 className="text-lg font-semibold text-scripture-800">
          Matthew Henry's Commentary
        </h3>
        <p className="text-sm text-scripture-600">
          {BOOK_NAME_MAP[book] || book} {chapter}
          {verse && `:${verse}`}
        </p>
      </div>

      {/* Commentary Content */}
      {commentary ? (
        <div
          className="commentary-content"
          dangerouslySetInnerHTML={{ __html: commentary.content }}
        />
      ) : (
        <div className="text-center py-8 text-scripture-500">
          <p>No commentary available for this passage.</p>
        </div>
      )}

      {/* Attribution */}
      <div className="mt-6 pt-4 border-t border-scripture-200">
        <p className="text-xs text-scripture-500">
          Commentary by Matthew Henry (1662-1714). Public domain.
        </p>
      </div>
    </div>
  );
}
