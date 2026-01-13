const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getUserData: () => ipcRenderer.invoke('get-user-data'),
  saveUserData: (data) => ipcRenderer.invoke('save-user-data', data),
  getBibleData: () => ipcRenderer.invoke('get-bible-data'),
  onMenuNewNote: (callback) => ipcRenderer.on('menu-new-note', callback),
  onMenuAbout: (callback) => ipcRenderer.on('menu-about', callback)
});
