import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Bible operations
  bible: {
    getBooks: () => ipcRenderer.invoke('bible:getBooks'),
    getChapter: (book: string, chapter: number, translation: string) =>
      ipcRenderer.invoke('bible:getChapter', book, chapter, translation),
    getVerse: (book: string, chapter: number, verse: number, translation: string) =>
      ipcRenderer.invoke('bible:getVerse', book, chapter, verse, translation),
    search: (query: string, translation: string) =>
      ipcRenderer.invoke('bible:search', query, translation),
    getTranslations: () => ipcRenderer.invoke('bible:getTranslations'),
  },

  // Lexicon operations
  lexicon: {
    getGreekWord: (strongsNumber: string) =>
      ipcRenderer.invoke('lexicon:getGreekWord', strongsNumber),
    getHebrewWord: (strongsNumber: string) =>
      ipcRenderer.invoke('lexicon:getHebrewWord', strongsNumber),
    getInterlinear: (book: string, chapter: number, verse: number) =>
      ipcRenderer.invoke('lexicon:getInterlinear', book, chapter, verse),
  },

  // Commentary operations
  commentary: {
    getMatthewHenry: (book: string, chapter: number) =>
      ipcRenderer.invoke('commentary:getMatthewHenry', book, chapter),
    getMatthewHenryVerse: (book: string, chapter: number, verse: number) =>
      ipcRenderer.invoke('commentary:getMatthewHenryVerse', book, chapter, verse),
  },
});
