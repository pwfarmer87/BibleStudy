const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../assets/icon.png'),
    title: 'Bible Study'
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Create application menu
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'New Note',
          accelerator: 'CmdOrCtrl+N',
          click: () => mainWindow.webContents.send('menu-new-note')
        },
        { type: 'separator' },
        {
          label: 'Exit',
          accelerator: 'Alt+F4',
          click: () => app.quit()
        }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About Bible Study',
          click: () => mainWindow.webContents.send('menu-about')
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// User data directory for storing notes and bookmarks
function getUserDataPath() {
  return path.join(app.getPath('userData'), 'user-data.json');
}

function loadUserData() {
  const dataPath = getUserDataPath();
  try {
    if (fs.existsSync(dataPath)) {
      return JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    }
  } catch (err) {
    console.error('Error loading user data:', err);
  }
  return { notes: [], bookmarks: [], highlights: [] };
}

function saveUserData(data) {
  const dataPath = getUserDataPath();
  try {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error('Error saving user data:', err);
    return false;
  }
}

// IPC handlers
ipcMain.handle('get-user-data', () => {
  return loadUserData();
});

ipcMain.handle('save-user-data', (event, data) => {
  return saveUserData(data);
});

ipcMain.handle('get-bible-data', () => {
  const bibleDataPath = path.join(__dirname, '../data/bible.json');
  try {
    if (fs.existsSync(bibleDataPath)) {
      return JSON.parse(fs.readFileSync(bibleDataPath, 'utf8'));
    }
  } catch (err) {
    console.error('Error loading Bible data:', err);
  }
  return null;
});

app.whenReady().then(() => {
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
