// Bible Study Application - Renderer Process

// Application State
let bibleData = null;
let userData = { notes: [], bookmarks: [], highlights: [] };
let currentBook = null;
let currentChapter = 1;
let selectedVerse = null;
let editingNoteId = null;

// DOM Elements
const elements = {
  oldTestamentBooks: document.getElementById('old-testament-books'),
  newTestamentBooks: document.getElementById('new-testament-books'),
  bookSelect: document.getElementById('book-select'),
  chapterSelect: document.getElementById('chapter-select'),
  chapterTitle: document.getElementById('chapter-title'),
  versesContainer: document.getElementById('verses-container'),
  prevChapter: document.getElementById('prev-chapter'),
  nextChapter: document.getElementById('next-chapter'),
  searchInput: document.getElementById('search-input'),
  searchBtn: document.getElementById('search-btn'),
  searchResults: document.getElementById('search-results'),
  searchCaseSensitive: document.getElementById('search-case-sensitive'),
  searchWholeWord: document.getElementById('search-whole-word'),
  notesList: document.getElementById('notes-list'),
  bookmarksList: document.getElementById('bookmarks-list'),
  addNoteBtn: document.getElementById('add-note-btn'),
  verseActions: document.getElementById('verse-actions'),
  noteModal: document.getElementById('note-modal'),
  noteModalTitle: document.getElementById('note-modal-title'),
  noteTitle: document.getElementById('note-title'),
  noteReference: document.getElementById('note-reference'),
  noteContent: document.getElementById('note-content'),
  noteSave: document.getElementById('note-save'),
  noteCancel: document.getElementById('note-cancel'),
  aboutModal: document.getElementById('about-modal')
};

// Bible book data (structure)
const bibleBooks = {
  old: [
    'Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy',
    'Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel',
    '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra',
    'Nehemiah', 'Esther', 'Job', 'Psalms', 'Proverbs',
    'Ecclesiastes', 'Song of Solomon', 'Isaiah', 'Jeremiah', 'Lamentations',
    'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos',
    'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk',
    'Zephaniah', 'Haggai', 'Zechariah', 'Malachi'
  ],
  new: [
    'Matthew', 'Mark', 'Luke', 'John', 'Acts',
    'Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians',
    'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians', '1 Timothy',
    '2 Timothy', 'Titus', 'Philemon', 'Hebrews', 'James',
    '1 Peter', '2 Peter', '1 John', '2 John', '3 John',
    'Jude', 'Revelation'
  ]
};

// Initialize application
async function init() {
  // Load Bible data
  bibleData = await window.electronAPI.getBibleData();

  // Load user data
  userData = await window.electronAPI.getUserData();

  // Setup UI
  setupBookLists();
  setupEventListeners();
  setupMenuListeners();
  renderNotes();
  renderBookmarks();

  // Update book select dropdown
  updateBookSelect();
}

// Setup book lists in sidebar
function setupBookLists() {
  // Old Testament
  bibleBooks.old.forEach(book => {
    const btn = document.createElement('button');
    btn.className = 'book-btn';
    btn.textContent = book;
    btn.addEventListener('click', () => loadBook(book));
    elements.oldTestamentBooks.appendChild(btn);
  });

  // New Testament
  bibleBooks.new.forEach(book => {
    const btn = document.createElement('button');
    btn.className = 'book-btn';
    btn.textContent = book;
    btn.addEventListener('click', () => loadBook(book));
    elements.newTestamentBooks.appendChild(btn);
  });
}

// Update book select dropdown
function updateBookSelect() {
  elements.bookSelect.innerHTML = '<option value="">Select Book</option>';

  const oldGroup = document.createElement('optgroup');
  oldGroup.label = 'Old Testament';
  bibleBooks.old.forEach(book => {
    const option = document.createElement('option');
    option.value = book;
    option.textContent = book;
    oldGroup.appendChild(option);
  });
  elements.bookSelect.appendChild(oldGroup);

  const newGroup = document.createElement('optgroup');
  newGroup.label = 'New Testament';
  bibleBooks.new.forEach(book => {
    const option = document.createElement('option');
    option.value = book;
    option.textContent = book;
    newGroup.appendChild(option);
  });
  elements.bookSelect.appendChild(newGroup);
}

// Setup event listeners
function setupEventListeners() {
  // Tab navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Testament collapse toggle
  document.querySelectorAll('.testament-title').forEach(title => {
    title.addEventListener('click', () => {
      title.classList.toggle('collapsed');
      title.nextElementSibling.classList.toggle('collapsed');
    });
  });

  // Book/Chapter selection
  elements.bookSelect.addEventListener('change', (e) => {
    if (e.target.value) {
      loadBook(e.target.value);
    }
  });

  elements.chapterSelect.addEventListener('change', (e) => {
    if (e.target.value && currentBook) {
      loadChapter(parseInt(e.target.value));
    }
  });

  // Chapter navigation
  elements.prevChapter.addEventListener('click', () => navigateChapter(-1));
  elements.nextChapter.addEventListener('click', () => navigateChapter(1));

  // Search
  elements.searchBtn.addEventListener('click', performSearch);
  elements.searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });

  // Notes
  elements.addNoteBtn.addEventListener('click', () => openNoteModal());
  elements.noteSave.addEventListener('click', saveNote);
  elements.noteCancel.addEventListener('click', closeNoteModal);

  // Verse actions
  document.getElementById('action-bookmark').addEventListener('click', toggleBookmark);
  document.getElementById('action-highlight').addEventListener('click', cycleHighlight);
  document.getElementById('action-note').addEventListener('click', () => openNoteModal(selectedVerse));
  document.getElementById('action-copy').addEventListener('click', copyVerse);

  // Modal close buttons
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      elements.noteModal.classList.add('hidden');
      elements.aboutModal.classList.add('hidden');
    });
  });

  // Close modals on outside click
  [elements.noteModal, elements.aboutModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
      }
    });
  });

  // Click outside verses to deselect
  elements.versesContainer.addEventListener('click', (e) => {
    if (e.target === elements.versesContainer) {
      deselectVerse();
    }
  });
}

// Setup menu listeners from main process
function setupMenuListeners() {
  window.electronAPI.onMenuNewNote(() => {
    switchTab('notes');
    openNoteModal();
  });

  window.electronAPI.onMenuAbout(() => {
    elements.aboutModal.classList.remove('hidden');
  });
}

// Tab switching
function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `${tabName}-panel`);
  });
}

// Load a book
function loadBook(bookName) {
  currentBook = bookName;
  currentChapter = 1;

  // Update active state in sidebar
  document.querySelectorAll('.book-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent === bookName);
  });

  // Update book select
  elements.bookSelect.value = bookName;

  // Update chapter select
  const bookData = bibleData ? bibleData[bookName] : null;
  const chapterCount = bookData ? Object.keys(bookData).length : getDefaultChapterCount(bookName);

  elements.chapterSelect.innerHTML = '';
  for (let i = 1; i <= chapterCount; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = `Chapter ${i}`;
    elements.chapterSelect.appendChild(option);
  }

  loadChapter(1);
}

// Load a chapter
function loadChapter(chapterNum) {
  currentChapter = chapterNum;
  elements.chapterSelect.value = chapterNum;

  elements.chapterTitle.textContent = `${currentBook} ${chapterNum}`;

  // Get verses
  let verses = [];
  if (bibleData && bibleData[currentBook] && bibleData[currentBook][chapterNum]) {
    verses = bibleData[currentBook][chapterNum];
  } else {
    // Show placeholder if no data
    elements.versesContainer.innerHTML = `
      <p class="welcome-message">
        Bible data not loaded. Please ensure the bible.json file is in the data folder.
      </p>
    `;
    return;
  }

  // Render verses
  elements.versesContainer.innerHTML = '';
  verses.forEach((verseText, index) => {
    const verseNum = index + 1;
    const verseSpan = document.createElement('span');
    verseSpan.className = 'verse';
    verseSpan.dataset.verse = verseNum;

    // Check for bookmarks and highlights
    const verseRef = `${currentBook} ${currentChapter}:${verseNum}`;
    const bookmark = userData.bookmarks.find(b => b.reference === verseRef);
    const highlight = userData.highlights.find(h => h.reference === verseRef);

    if (bookmark) {
      verseSpan.classList.add('bookmarked');
    }

    if (highlight) {
      verseSpan.classList.add(`highlighted-${highlight.color}`);
    }

    verseSpan.innerHTML = `<sup class="verse-num">${verseNum}</sup>${verseText} `;
    verseSpan.addEventListener('click', (e) => {
      e.stopPropagation();
      selectVerse(verseNum);
    });

    elements.versesContainer.appendChild(verseSpan);
  });

  // Update navigation buttons
  updateNavigationButtons();

  // Deselect any selected verse
  deselectVerse();
}

// Navigate chapters
function navigateChapter(direction) {
  if (!currentBook) return;

  const bookData = bibleData ? bibleData[currentBook] : null;
  const chapterCount = bookData ? Object.keys(bookData).length : getDefaultChapterCount(currentBook);

  const newChapter = currentChapter + direction;

  if (newChapter >= 1 && newChapter <= chapterCount) {
    loadChapter(newChapter);
  }
}

// Update navigation button states
function updateNavigationButtons() {
  if (!currentBook) {
    elements.prevChapter.disabled = true;
    elements.nextChapter.disabled = true;
    return;
  }

  const bookData = bibleData ? bibleData[currentBook] : null;
  const chapterCount = bookData ? Object.keys(bookData).length : getDefaultChapterCount(currentBook);

  elements.prevChapter.disabled = currentChapter <= 1;
  elements.nextChapter.disabled = currentChapter >= chapterCount;
}

// Select a verse
function selectVerse(verseNum) {
  // Deselect previous
  document.querySelectorAll('.verse.selected').forEach(v => v.classList.remove('selected'));

  // Select new
  const verseEl = document.querySelector(`.verse[data-verse="${verseNum}"]`);
  if (verseEl) {
    verseEl.classList.add('selected');
    selectedVerse = {
      book: currentBook,
      chapter: currentChapter,
      verse: verseNum,
      text: verseEl.textContent.replace(/^\d+/, '').trim()
    };
    elements.verseActions.classList.remove('hidden');
  }
}

// Deselect verse
function deselectVerse() {
  document.querySelectorAll('.verse.selected').forEach(v => v.classList.remove('selected'));
  selectedVerse = null;
  elements.verseActions.classList.add('hidden');
}

// Toggle bookmark
function toggleBookmark() {
  if (!selectedVerse) return;

  const reference = `${selectedVerse.book} ${selectedVerse.chapter}:${selectedVerse.verse}`;
  const existingIndex = userData.bookmarks.findIndex(b => b.reference === reference);

  if (existingIndex >= 0) {
    userData.bookmarks.splice(existingIndex, 1);
  } else {
    userData.bookmarks.push({
      id: Date.now(),
      reference: reference,
      text: selectedVerse.text,
      date: new Date().toISOString()
    });
  }

  saveUserData();
  renderBookmarks();
  loadChapter(currentChapter); // Refresh to show bookmark icon
}

// Cycle highlight colors
const highlightColors = ['yellow', 'green', 'blue', 'pink', null];

function cycleHighlight() {
  if (!selectedVerse) return;

  const reference = `${selectedVerse.book} ${selectedVerse.chapter}:${selectedVerse.verse}`;
  const existingIndex = userData.highlights.findIndex(h => h.reference === reference);

  let currentColorIndex = -1;
  if (existingIndex >= 0) {
    currentColorIndex = highlightColors.indexOf(userData.highlights[existingIndex].color);
    userData.highlights.splice(existingIndex, 1);
  }

  const nextColorIndex = (currentColorIndex + 1) % highlightColors.length;
  const nextColor = highlightColors[nextColorIndex];

  if (nextColor) {
    userData.highlights.push({
      id: Date.now(),
      reference: reference,
      color: nextColor
    });
  }

  saveUserData();
  loadChapter(currentChapter); // Refresh to show highlight
}

// Copy verse
function copyVerse() {
  if (!selectedVerse) return;

  const text = `${selectedVerse.book} ${selectedVerse.chapter}:${selectedVerse.verse} - ${selectedVerse.text}`;
  navigator.clipboard.writeText(text);

  // Brief visual feedback
  const btn = document.getElementById('action-copy');
  const originalText = btn.textContent;
  btn.textContent = 'Copied!';
  setTimeout(() => {
    btn.textContent = originalText;
  }, 1000);
}

// Search functionality
function performSearch() {
  const query = elements.searchInput.value.trim();
  if (!query || !bibleData) {
    elements.searchResults.innerHTML = '<div class="empty-state">Enter a search term</div>';
    return;
  }

  const caseSensitive = elements.searchCaseSensitive.checked;
  const wholeWord = elements.searchWholeWord.checked;

  const results = [];
  const searchQuery = caseSensitive ? query : query.toLowerCase();

  // Search through all books
  Object.keys(bibleData).forEach(book => {
    Object.keys(bibleData[book]).forEach(chapter => {
      bibleData[book][chapter].forEach((verse, index) => {
        const verseText = caseSensitive ? verse : verse.toLowerCase();
        let found = false;

        if (wholeWord) {
          const regex = new RegExp(`\\b${escapeRegex(searchQuery)}\\b`, caseSensitive ? '' : 'i');
          found = regex.test(verse);
        } else {
          found = verseText.includes(searchQuery);
        }

        if (found) {
          results.push({
            book,
            chapter: parseInt(chapter),
            verse: index + 1,
            text: verse
          });
        }
      });
    });
  });

  // Render results
  if (results.length === 0) {
    elements.searchResults.innerHTML = '<div class="empty-state">No results found</div>';
  } else {
    elements.searchResults.innerHTML = `<div class="search-count">${results.length} result(s) found</div>`;

    // Limit displayed results
    const displayResults = results.slice(0, 100);

    displayResults.forEach(result => {
      const div = document.createElement('div');
      div.className = 'search-result-item';

      // Highlight the search term in the text
      const highlightedText = highlightSearchTerm(result.text, query, caseSensitive);

      div.innerHTML = `
        <div class="search-result-ref">${result.book} ${result.chapter}:${result.verse}</div>
        <div class="search-result-text">${highlightedText}</div>
      `;

      div.addEventListener('click', () => {
        loadBook(result.book);
        loadChapter(result.chapter);
        switchTab('books');

        // Highlight and scroll to the verse
        setTimeout(() => {
          selectVerse(result.verse);
          const verseEl = document.querySelector(`.verse[data-verse="${result.verse}"]`);
          if (verseEl) {
            verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 100);
      });

      elements.searchResults.appendChild(div);
    });

    if (results.length > 100) {
      elements.searchResults.innerHTML += `<div class="empty-state">Showing first 100 of ${results.length} results</div>`;
    }
  }
}

function highlightSearchTerm(text, query, caseSensitive) {
  const regex = new RegExp(`(${escapeRegex(query)})`, caseSensitive ? 'g' : 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Notes functionality
function openNoteModal(verseData = null) {
  editingNoteId = null;
  elements.noteModalTitle.textContent = 'New Note';
  elements.noteTitle.value = '';
  elements.noteContent.value = '';

  if (verseData) {
    elements.noteReference.textContent = `${verseData.book} ${verseData.chapter}:${verseData.verse}`;
    elements.noteReference.style.display = 'block';
    elements.noteReference.dataset.reference = `${verseData.book} ${verseData.chapter}:${verseData.verse}`;
    elements.noteReference.dataset.text = verseData.text;
  } else {
    elements.noteReference.style.display = 'none';
    elements.noteReference.dataset.reference = '';
    elements.noteReference.dataset.text = '';
  }

  elements.noteModal.classList.remove('hidden');
  elements.noteTitle.focus();
}

function editNote(noteId) {
  const note = userData.notes.find(n => n.id === noteId);
  if (!note) return;

  editingNoteId = noteId;
  elements.noteModalTitle.textContent = 'Edit Note';
  elements.noteTitle.value = note.title;
  elements.noteContent.value = note.content;

  if (note.reference) {
    elements.noteReference.textContent = note.reference;
    elements.noteReference.style.display = 'block';
    elements.noteReference.dataset.reference = note.reference;
    elements.noteReference.dataset.text = note.verseText || '';
  } else {
    elements.noteReference.style.display = 'none';
    elements.noteReference.dataset.reference = '';
    elements.noteReference.dataset.text = '';
  }

  elements.noteModal.classList.remove('hidden');
  elements.noteTitle.focus();
}

function saveNote() {
  const title = elements.noteTitle.value.trim();
  const content = elements.noteContent.value.trim();
  const reference = elements.noteReference.dataset.reference;
  const verseText = elements.noteReference.dataset.text;

  if (!title && !content) {
    closeNoteModal();
    return;
  }

  if (editingNoteId) {
    // Update existing note
    const note = userData.notes.find(n => n.id === editingNoteId);
    if (note) {
      note.title = title || 'Untitled Note';
      note.content = content;
      note.updatedAt = new Date().toISOString();
    }
  } else {
    // Create new note
    userData.notes.push({
      id: Date.now(),
      title: title || 'Untitled Note',
      content: content,
      reference: reference || null,
      verseText: verseText || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  saveUserData();
  renderNotes();
  closeNoteModal();
}

function closeNoteModal() {
  elements.noteModal.classList.add('hidden');
  editingNoteId = null;
}

function deleteNote(noteId) {
  userData.notes = userData.notes.filter(n => n.id !== noteId);
  saveUserData();
  renderNotes();
}

function renderNotes() {
  if (userData.notes.length === 0) {
    elements.notesList.innerHTML = '<div class="empty-state">No notes yet. Click "+ New Note" to create one.</div>';
    return;
  }

  elements.notesList.innerHTML = '';

  // Sort by updated date, newest first
  const sortedNotes = [...userData.notes].sort((a, b) =>
    new Date(b.updatedAt) - new Date(a.updatedAt)
  );

  sortedNotes.forEach(note => {
    const div = document.createElement('div');
    div.className = 'note-item';

    const date = new Date(note.updatedAt).toLocaleDateString();
    const preview = note.content.substring(0, 100) + (note.content.length > 100 ? '...' : '');

    div.innerHTML = `
      <button class="delete-btn" title="Delete note">&times;</button>
      <div class="note-title">${escapeHtml(note.title)}</div>
      ${note.reference ? `<div class="note-preview" style="color: #8bc34a;">${note.reference}</div>` : ''}
      <div class="note-preview">${escapeHtml(preview)}</div>
      <div class="note-date">${date}</div>
    `;

    div.querySelector('.delete-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      if (confirm('Delete this note?')) {
        deleteNote(note.id);
      }
    });

    div.addEventListener('click', () => editNote(note.id));

    elements.notesList.appendChild(div);
  });
}

// Bookmarks functionality
function deleteBookmark(bookmarkId) {
  userData.bookmarks = userData.bookmarks.filter(b => b.id !== bookmarkId);
  saveUserData();
  renderBookmarks();
  if (currentBook) {
    loadChapter(currentChapter);
  }
}

function renderBookmarks() {
  if (userData.bookmarks.length === 0) {
    elements.bookmarksList.innerHTML = '<div class="empty-state">No bookmarks yet. Select a verse and click "Bookmark" to add one.</div>';
    return;
  }

  elements.bookmarksList.innerHTML = '';

  // Sort by date, newest first
  const sortedBookmarks = [...userData.bookmarks].sort((a, b) =>
    new Date(b.date) - new Date(a.date)
  );

  sortedBookmarks.forEach(bookmark => {
    const div = document.createElement('div');
    div.className = 'bookmark-item';

    const preview = bookmark.text.substring(0, 80) + (bookmark.text.length > 80 ? '...' : '');

    div.innerHTML = `
      <button class="delete-btn" title="Remove bookmark">&times;</button>
      <div class="bookmark-ref">${bookmark.reference}</div>
      <div class="bookmark-text">${escapeHtml(preview)}</div>
    `;

    div.querySelector('.delete-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      deleteBookmark(bookmark.id);
    });

    div.addEventListener('click', () => {
      // Parse reference and navigate
      const match = bookmark.reference.match(/^(.+)\s+(\d+):(\d+)$/);
      if (match) {
        const [, book, chapter, verse] = match;
        loadBook(book);
        loadChapter(parseInt(chapter));
        switchTab('books');

        setTimeout(() => {
          selectVerse(parseInt(verse));
          const verseEl = document.querySelector(`.verse[data-verse="${verse}"]`);
          if (verseEl) {
            verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 100);
      }
    });

    elements.bookmarksList.appendChild(div);
  });
}

// Save user data
async function saveUserData() {
  await window.electronAPI.saveUserData(userData);
}

// Helper function to escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Default chapter counts for when Bible data is not available
function getDefaultChapterCount(book) {
  const chapterCounts = {
    'Genesis': 50, 'Exodus': 40, 'Leviticus': 27, 'Numbers': 36, 'Deuteronomy': 34,
    'Joshua': 24, 'Judges': 21, 'Ruth': 4, '1 Samuel': 31, '2 Samuel': 24,
    '1 Kings': 22, '2 Kings': 25, '1 Chronicles': 29, '2 Chronicles': 36, 'Ezra': 10,
    'Nehemiah': 13, 'Esther': 10, 'Job': 42, 'Psalms': 150, 'Proverbs': 31,
    'Ecclesiastes': 12, 'Song of Solomon': 8, 'Isaiah': 66, 'Jeremiah': 52, 'Lamentations': 5,
    'Ezekiel': 48, 'Daniel': 12, 'Hosea': 14, 'Joel': 3, 'Amos': 9,
    'Obadiah': 1, 'Jonah': 4, 'Micah': 7, 'Nahum': 3, 'Habakkuk': 3,
    'Zephaniah': 3, 'Haggai': 2, 'Zechariah': 14, 'Malachi': 4,
    'Matthew': 28, 'Mark': 16, 'Luke': 24, 'John': 21, 'Acts': 28,
    'Romans': 16, '1 Corinthians': 16, '2 Corinthians': 13, 'Galatians': 6, 'Ephesians': 6,
    'Philippians': 4, 'Colossians': 4, '1 Thessalonians': 5, '2 Thessalonians': 3, '1 Timothy': 6,
    '2 Timothy': 4, 'Titus': 3, 'Philemon': 1, 'Hebrews': 13, 'James': 5,
    '1 Peter': 5, '2 Peter': 3, '1 John': 5, '2 John': 1, '3 John': 1,
    'Jude': 1, 'Revelation': 22
  };
  return chapterCounts[book] || 1;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
