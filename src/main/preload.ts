import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods to renderer
contextBridge.exposeInMainWorld('electronAPI', {
  // Settings
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings: any) => ipcRenderer.invoke('save-settings', settings),

  // History
  getHistory: () => ipcRenderer.invoke('get-history'),
  saveTranslation: (translation: any) => ipcRenderer.invoke('save-translation', translation),
  clearHistory: () => ipcRenderer.invoke('clear-history'),

  // Favorites
  getFavorites: () => ipcRenderer.invoke('get-favorites'),
  addFavorite: (translation: any) => ipcRenderer.invoke('add-favorite', translation),
  removeFavorite: (id: string) => ipcRenderer.invoke('remove-favorite', id),

  // Window controls
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  maximizeWindow: () => ipcRenderer.send('maximize-window'),
  closeWindow: () => ipcRenderer.send('close-window'),

  // Updates
  installUpdate: () => ipcRenderer.send('install-update'),

  // Event listeners
  onUpdateAvailable: (callback: () => void) => {
    ipcRenderer.on('update-available', callback);
  },
  onUpdateDownloaded: (callback: () => void) => {
    ipcRenderer.on('update-downloaded', callback);
  },
  onFocusInput: (callback: () => void) => {
    ipcRenderer.on('focus-input', callback);
  },
  onOpenSettings: (callback: () => void) => {
    ipcRenderer.on('open-settings', callback);
  },

  // Remove listeners
  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel);
  }
});

// Type definitions for TypeScript
declare global {
  interface Window {
    electronAPI: {
      getSettings: () => Promise<any>;
      saveSettings: (settings: any) => Promise<boolean>;
      getHistory: () => Promise<any[]>;
      saveTranslation: (translation: any) => Promise<boolean>;
      clearHistory: () => Promise<boolean>;
      getFavorites: () => Promise<any[]>;
      addFavorite: (translation: any) => Promise<boolean>;
      removeFavorite: (id: string) => Promise<boolean>;
      minimizeWindow: () => void;
      maximizeWindow: () => void;
      closeWindow: () => void;
      installUpdate: () => void;
      onUpdateAvailable: (callback: () => void) => void;
      onUpdateDownloaded: (callback: () => void) => void;
      onFocusInput: (callback: () => void) => void;
      onOpenSettings: (callback: () => void) => void;
      removeAllListeners: (channel: string) => void;
    };
  }
}
