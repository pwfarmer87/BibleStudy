import { useState } from 'react';
import type { BibleBook } from '../types';

interface SidebarProps {
  books: BibleBook[];
  selectedBook: string;
  selectedChapter: number;
  onBookSelect: (bookId: string) => void;
  onChapterSelect: (chapter: number) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({
  books,
  selectedBook,
  selectedChapter,
  onBookSelect,
  onChapterSelect,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  const [expandedBook, setExpandedBook] = useState<string | null>(selectedBook);

  const otBooks = books.filter(b => b.testament === 'OT');
  const ntBooks = books.filter(b => b.testament === 'NT');

  const handleBookClick = (bookId: string) => {
    if (expandedBook === bookId) {
      setExpandedBook(null);
    } else {
      setExpandedBook(bookId);
      onBookSelect(bookId);
    }
  };

  const currentBook = books.find(b => b.id === selectedBook);

  if (collapsed) {
    return (
      <div className="w-12 bg-scripture-800 flex flex-col">
        <button
          onClick={onToggleCollapse}
          className="p-3 text-white hover:bg-scripture-700 transition-colors"
          title="Expand sidebar"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="w-64 bg-scripture-800 text-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-scripture-700">
        <h2 className="font-bold text-lg">Books</h2>
        <button
          onClick={onToggleCollapse}
          className="p-1 hover:bg-scripture-700 rounded transition-colors"
          title="Collapse sidebar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Book List */}
      <div className="flex-1 overflow-auto">
        {/* Old Testament */}
        <div className="py-2">
          <h3 className="px-4 py-2 text-scripture-400 text-xs font-semibold uppercase tracking-wider">
            Old Testament
          </h3>
          {otBooks.map(book => (
            <BookItem
              key={book.id}
              book={book}
              isSelected={selectedBook === book.id}
              isExpanded={expandedBook === book.id}
              selectedChapter={selectedChapter}
              onClick={() => handleBookClick(book.id)}
              onChapterSelect={onChapterSelect}
            />
          ))}
        </div>

        {/* New Testament */}
        <div className="py-2 border-t border-scripture-700">
          <h3 className="px-4 py-2 text-scripture-400 text-xs font-semibold uppercase tracking-wider">
            New Testament
          </h3>
          {ntBooks.map(book => (
            <BookItem
              key={book.id}
              book={book}
              isSelected={selectedBook === book.id}
              isExpanded={expandedBook === book.id}
              selectedChapter={selectedChapter}
              onClick={() => handleBookClick(book.id)}
              onChapterSelect={onChapterSelect}
            />
          ))}
        </div>
      </div>

      {/* Current Location */}
      {currentBook && (
        <div className="p-4 border-t border-scripture-700 bg-scripture-900">
          <p className="text-sm text-scripture-300">Current:</p>
          <p className="font-medium">{currentBook.name} {selectedChapter}</p>
        </div>
      )}
    </div>
  );
}

interface BookItemProps {
  book: BibleBook;
  isSelected: boolean;
  isExpanded: boolean;
  selectedChapter: number;
  onClick: () => void;
  onChapterSelect: (chapter: number) => void;
}

function BookItem({
  book,
  isSelected,
  isExpanded,
  selectedChapter,
  onClick,
  onChapterSelect,
}: BookItemProps) {
  const chapters = Array.from({ length: book.chapters }, (_, i) => i + 1);

  return (
    <div>
      <button
        onClick={onClick}
        className={`w-full px-4 py-2 text-left flex items-center justify-between transition-colors ${
          isSelected ? 'bg-scripture-600' : 'hover:bg-scripture-700'
        }`}
      >
        <span className="truncate">{book.name}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="bg-scripture-900 px-4 py-2">
          <div className="grid grid-cols-5 gap-1">
            {chapters.map(ch => (
              <button
                key={ch}
                onClick={() => onChapterSelect(ch)}
                className={`p-1 text-sm rounded transition-colors ${
                  ch === selectedChapter && isSelected
                    ? 'bg-scripture-500 text-white'
                    : 'hover:bg-scripture-700 text-scripture-300'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
