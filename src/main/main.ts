import { app, BrowserWindow, ipcMain, Tray, Menu, globalShortcut, nativeImage } from 'electron';
import { autoUpdater } from 'electron-updater';
import log from 'electron-log';
import Store from 'electron-store';
import path from 'path';

// Configure logging
log.transports.file.level = 'info';
autoUpdater.logger = log;

// Persistent storage
const store = new Store();

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;

// Windows 11 optimized window creation
function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    backgroundColor: '#1a1a1a',
    show: false,
    frame: true,
    titleBarStyle: 'default',
    icon: path.join(__dirname, '../../assets/icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      devTools: !app.isPackaged,
      sandbox: false
    }
  });

  // Windows 11 specific optimizations
  if (process.platform === 'win32') {
    mainWindow.setBackgroundMaterial('acrylic');
  }

  // Load the app
  if (app.isPackaged) {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../dist/renderer/index.html'));
  }

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
    mainWindow?.focus();
  });

  // Handle window close
  mainWindow.on('close', (event) => {
    if (!app.isQuitting) {
      event.preventDefault();
      mainWindow?.hide();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Setup auto-updater
  setupAutoUpdater();
}

// Create system tray
function createTray(): void {
  const iconPath = path.join(__dirname, '../../assets/tray-icon.png');
  const trayIcon = nativeImage.createFromPath(iconPath);
  tray = new Tray(trayIcon);

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show App',
      click: () => {
        mainWindow?.show();
      }
    },
    {
      label: 'Quick Translate',
      accelerator: 'Ctrl+Shift+T',
      click: () => {
        mainWindow?.show();
        mainWindow?.webContents.send('focus-input');
      }
    },
    { type: 'separator' },
    {
      label: 'Settings',
      click: () => {
        mainWindow?.show();
        mainWindow?.webContents.send('open-settings');
      }
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        app.isQuitting = true;
        app.quit();
      }
    }
  ]);

  tray.setToolTip('AI Language Translator');
  tray.setContextMenu(contextMenu);

  tray.on('click', () => {
    mainWindow?.show();
  });
}

// Setup global shortcuts
function setupShortcuts(): void {
  // Quick translate shortcut
  globalShortcut.register('CommandOrControl+Shift+T', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.focus();
      } else {
        mainWindow.show();
      }
      mainWindow.webContents.send('focus-input');
    }
  });

  // Hide/Show shortcut
  globalShortcut.register('CommandOrControl+Shift+H', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide();
      } else {
        mainWindow.show();
      }
    }
  });
}

// Setup auto-updater
function setupAutoUpdater(): void {
  autoUpdater.checkForUpdatesAndNotify();

  autoUpdater.on('update-available', () => {
    mainWindow?.webContents.send('update-available');
    log.info('Update available');
  });

  autoUpdater.on('update-downloaded', () => {
    mainWindow?.webContents.send('update-downloaded');
    log.info('Update downloaded');
  });

  autoUpdater.on('error', (error) => {
    log.error('Update error:', error);
  });
}

// IPC Handlers
function setupIpcHandlers(): void {
  // Get stored settings
  ipcMain.handle('get-settings', () => {
    return store.get('settings', {
      theme: 'dark',
      language: 'en',
      autoDetect: true,
      saveHistory: true,
      voiceEnabled: true,
      apiKey: ''
    });
  });

  // Save settings
  ipcMain.handle('save-settings', (event, settings) => {
    store.set('settings', settings);
    return true;
  });

  // Get translation history
  ipcMain.handle('get-history', () => {
    return store.get('history', []);
  });

  // Save translation to history
  ipcMain.handle('save-translation', (event, translation) => {
    const history = store.get('history', []) as any[];
    history.unshift({
      ...translation,
      timestamp: Date.now()
    });
    // Keep only last 100 translations
    const trimmedHistory = history.slice(0, 100);
    store.set('history', trimmedHistory);
    return true;
  });

  // Clear history
  ipcMain.handle('clear-history', () => {
    store.set('history', []);
    return true;
  });

  // Get favorites
  ipcMain.handle('get-favorites', () => {
    return store.get('favorites', []);
  });

  // Add to favorites
  ipcMain.handle('add-favorite', (event, translation) => {
    const favorites = store.get('favorites', []) as any[];
    favorites.unshift(translation);
    store.set('favorites', favorites);
    return true;
  });

  // Remove from favorites
  ipcMain.handle('remove-favorite', (event, id) => {
    const favorites = store.get('favorites', []) as any[];
    const filtered = favorites.filter((f: any) => f.id !== id);
    store.set('favorites', filtered);
    return true;
  });

  // Install update
  ipcMain.on('install-update', () => {
    autoUpdater.quitAndInstall();
  });

  // Minimize window
  ipcMain.on('minimize-window', () => {
    mainWindow?.minimize();
  });

  // Maximize/restore window
  ipcMain.on('maximize-window', () => {
    if (mainWindow?.isMaximized()) {
      mainWindow.restore();
    } else {
      mainWindow?.maximize();
    }
  });

  // Close window
  ipcMain.on('close-window', () => {
    mainWindow?.hide();
  });
}

// App lifecycle
app.on('ready', () => {
  createWindow();
  createTray();
  setupShortcuts();
  setupIpcHandlers();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  } else {
    mainWindow.show();
  }
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

// Handle errors
process.on('uncaughtException', (error) => {
  log.error('Uncaught exception:', error);
});

process.on('unhandledRejection', (error) => {
  log.error('Unhandled rejection:', error);
});
