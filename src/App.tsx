import { useState, useEffect } from 'react';
import { BibleReader } from './components/BibleReader';
import { Sidebar } from './components/Sidebar';
import { LexiconPanel } from './components/LexiconPanel';
import { CommentaryPanel } from './components/CommentaryPanel';
import { InterlinearView } from './components/InterlinearView';
import { SearchPanel } from './components/SearchPanel';
import type { BibleBook, BibleTranslation, GreekWord, HebrewWord } from './types';

type RightPanelView = 'commentary' | 'lexicon' | 'interlinear' | 'search';

function App() {
  const [books, setBooks] = useState<BibleBook[]>([]);
  const [translations, setTranslations] = useState<BibleTranslation[]>([]);
  const [selectedBook, setSelectedBook] = useState<string>('JHN');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [selectedTranslation, setSelectedTranslation] = useState<string>('KJV');
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [rightPanelView, setRightPanelView] = useState<RightPanelView>('commentary');
  const [selectedWord, setSelectedWord] = useState<GreekWord | HebrewWord | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    if (window.electronAPI) {
      const [booksData, translationsData] = await Promise.all([
        window.electronAPI.bible.getBooks(),
        window.electronAPI.bible.getTranslations(),
      ]);
      setBooks(booksData);
      setTranslations(translationsData);
    } else {
      // Fallback for development without Electron
      setBooks([
        { id: 'GEN', name: 'Genesis', chapters: 50, testament: 'OT' },
        { id: 'EXO', name: 'Exodus', chapters: 40, testament: 'OT' },
        { id: 'PSA', name: 'Psalms', chapters: 150, testament: 'OT' },
        { id: 'MAT', name: 'Matthew', chapters: 28, testament: 'NT' },
        { id: 'JHN', name: 'John', chapters: 21, testament: 'NT' },
        { id: 'ROM', name: 'Romans', chapters: 16, testament: 'NT' },
        { id: 'REV', name: 'Revelation', chapters: 22, testament: 'NT' },
      ]);
      setTranslations([
        { id: 'KJV', name: 'King James Version', language: 'en', hasStrongs: true },
        { id: 'WEB', name: 'World English Bible', language: 'en', hasStrongs: false },
      ]);
    }
  };

  const handleBookSelect = (bookId: string) => {
    setSelectedBook(bookId);
    setSelectedChapter(1);
    setSelectedVerse(null);
  };

  const handleChapterSelect = (chapter: number) => {
    setSelectedChapter(chapter);
    setSelectedVerse(null);
  };

  const handleVerseSelect = (verse: number) => {
    setSelectedVerse(verse === selectedVerse ? null : verse);
  };

  const handleStrongsClick = async (strongsNumber: string) => {
    if (!window.electronAPI) return;

    const isGreek = strongsNumber.toUpperCase().startsWith('G');
    const word = isGreek
      ? await window.electronAPI.lexicon.getGreekWord(strongsNumber)
      : await window.electronAPI.lexicon.getHebrewWord(strongsNumber);

    if (word) {
      setSelectedWord(word);
      setRightPanelView('lexicon');
    }
  };

  const handleSearchResultClick = (book: string, chapter: number, verse: number) => {
    setSelectedBook(book);
    setSelectedChapter(chapter);
    setSelectedVerse(verse);
    setRightPanelView('commentary');
  };

  const currentBook = books.find(b => b.id === selectedBook);

  return (
    <div className="flex h-screen bg-scripture-50">
      {/* Sidebar */}
      <Sidebar
        books={books}
        selectedBook={selectedBook}
        selectedChapter={selectedChapter}
        onBookSelect={handleBookSelect}
        onChapterSelect={handleChapterSelect}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-scripture-700 text-white px-6 py-3 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">Bible Study</h1>
            <span className="text-scripture-200">
              {currentBook?.name} {selectedChapter}
              {selectedVerse && `:${selectedVerse}`}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedTranslation}
              onChange={(e) => setSelectedTranslation(e.target.value)}
              className="select-input text-scripture-800"
            >
              {translations.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Bible Text Panel */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <BibleReader
              book={selectedBook}
              chapter={selectedChapter}
              translation={selectedTranslation}
              selectedVerse={selectedVerse}
              onVerseSelect={handleVerseSelect}
              onStrongsClick={handleStrongsClick}
            />
          </div>

          {/* Right Panel */}
          <div className="w-96 flex flex-col border-l border-scripture-200 bg-white">
            {/* Panel Tabs */}
            <div className="flex border-b border-scripture-200">
              <button
                onClick={() => setRightPanelView('commentary')}
                className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                  rightPanelView === 'commentary'
                    ? 'bg-scripture-100 text-scripture-800 border-b-2 border-scripture-600'
                    : 'text-scripture-600 hover:bg-scripture-50'
                }`}
              >
                Commentary
              </button>
              <button
                onClick={() => setRightPanelView('lexicon')}
                className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                  rightPanelView === 'lexicon'
                    ? 'bg-scripture-100 text-scripture-800 border-b-2 border-scripture-600'
                    : 'text-scripture-600 hover:bg-scripture-50'
                }`}
              >
                Lexicon
              </button>
              <button
                onClick={() => setRightPanelView('interlinear')}
                className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                  rightPanelView === 'interlinear'
                    ? 'bg-scripture-100 text-scripture-800 border-b-2 border-scripture-600'
                    : 'text-scripture-600 hover:bg-scripture-50'
                }`}
              >
                Interlinear
              </button>
              <button
                onClick={() => setRightPanelView('search')}
                className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                  rightPanelView === 'search'
                    ? 'bg-scripture-100 text-scripture-800 border-b-2 border-scripture-600'
                    : 'text-scripture-600 hover:bg-scripture-50'
                }`}
              >
                Search
              </button>
            </div>

            {/* Panel Content */}
            <div className="flex-1 overflow-auto">
              {rightPanelView === 'commentary' && (
                <CommentaryPanel
                  book={selectedBook}
                  chapter={selectedChapter}
                  verse={selectedVerse}
                />
              )}
              {rightPanelView === 'lexicon' && (
                <LexiconPanel
                  word={selectedWord}
                  onStrongsClick={handleStrongsClick}
                />
              )}
              {rightPanelView === 'interlinear' && (
                <InterlinearView
                  book={selectedBook}
                  chapter={selectedChapter}
                  verse={selectedVerse || 1}
                  onStrongsClick={handleStrongsClick}
                />
              )}
              {rightPanelView === 'search' && (
                <SearchPanel
                  translation={selectedTranslation}
                  onResultClick={handleSearchResultClick}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
