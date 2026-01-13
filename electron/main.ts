import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { BibleService } from './services/bibleService';
import { LexiconService } from './services/lexiconService';
import { CommentaryService } from './services/commentaryService';

let mainWindow: BrowserWindow | null = null;
let bibleService: BibleService;
let lexiconService: LexiconService;
let commentaryService: CommentaryService;

const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#faf8f5',
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  // Initialize services
  bibleService = new BibleService();
  lexiconService = new LexiconService();
  commentaryService = new CommentaryService();

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers for Bible operations
ipcMain.handle('bible:getBooks', async () => {
  return bibleService.getBooks();
});

ipcMain.handle('bible:getChapter', async (_event, book: string, chapter: number, translation: string) => {
  return bibleService.getChapter(book, chapter, translation);
});

ipcMain.handle('bible:getVerse', async (_event, book: string, chapter: number, verse: number, translation: string) => {
  return bibleService.getVerse(book, chapter, verse, translation);
});

ipcMain.handle('bible:search', async (_event, query: string, translation: string) => {
  return bibleService.search(query, translation);
});

ipcMain.handle('bible:getTranslations', async () => {
  return bibleService.getTranslations();
});

// IPC Handlers for Lexicon operations
ipcMain.handle('lexicon:getGreekWord', async (_event, strongsNumber: string) => {
  return lexiconService.getGreekWord(strongsNumber);
});

ipcMain.handle('lexicon:getHebrewWord', async (_event, strongsNumber: string) => {
  return lexiconService.getHebrewWord(strongsNumber);
});

ipcMain.handle('lexicon:getInterlinear', async (_event, book: string, chapter: number, verse: number) => {
  return lexiconService.getInterlinear(book, chapter, verse);
});

// IPC Handlers for Commentary operations
ipcMain.handle('commentary:getMatthewHenry', async (_event, book: string, chapter: number) => {
  return commentaryService.getMatthewHenry(book, chapter);
});

ipcMain.handle('commentary:getMatthewHenryVerse', async (_event, book: string, chapter: number, verse: number) => {
  return commentaryService.getMatthewHenryVerse(book, chapter, verse);
});
