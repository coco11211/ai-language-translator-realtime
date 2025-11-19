import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Settings as SettingsIcon,
  History as HistoryIcon,
  Star as StarIcon,
  Close as CloseIcon,
  Minimize as MinimizeIcon,
  CropSquare as MaximizeIcon,
} from '@mui/icons-material';
import TranslatorPanel from './components/TranslatorPanel';
import HistoryPanel from './components/HistoryPanel';
import FavoritesPanel from './components/FavoritesPanel';
import SettingsPanel from './components/SettingsPanel';

type View = 'translator' | 'history' | 'favorites' | 'settings';

interface Settings {
  theme: string;
  language: string;
  autoDetect: boolean;
  saveHistory: boolean;
  voiceEnabled: boolean;
  apiKey: string;
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('translator');
  const [settings, setSettings] = useState<Settings>({
    theme: 'dark',
    language: 'en',
    autoDetect: true,
    saveHistory: true,
    voiceEnabled: true,
    apiKey: '',
  });
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [updateDownloaded, setUpdateDownloaded] = useState(false);

  useEffect(() => {
    // Load settings
    window.electronAPI.getSettings().then((loadedSettings) => {
      setSettings(loadedSettings);
    });

    // Setup update listeners
    window.electronAPI.onUpdateAvailable(() => {
      setUpdateAvailable(true);
    });

    window.electronAPI.onUpdateDownloaded(() => {
      setUpdateDownloaded(true);
    });

    window.electronAPI.onOpenSettings(() => {
      setCurrentView('settings');
    });

    return () => {
      window.electronAPI.removeAllListeners('update-available');
      window.electronAPI.removeAllListeners('update-downloaded');
      window.electronAPI.removeAllListeners('open-settings');
    };
  }, []);

  const handleInstallUpdate = () => {
    window.electronAPI.installUpdate();
  };

  const handleSaveSettings = async (newSettings: Settings) => {
    await window.electronAPI.saveSettings(newSettings);
    setSettings(newSettings);
  };

  const renderView = () => {
    switch (currentView) {
      case 'translator':
        return <TranslatorPanel settings={settings} />;
      case 'history':
        return <HistoryPanel />;
      case 'favorites':
        return <FavoritesPanel />;
      case 'settings':
        return <SettingsPanel settings={settings} onSave={handleSaveSettings} />;
      default:
        return <TranslatorPanel settings={settings} />;
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', bgcolor: 'background.default' }}>
      {/* Custom Title Bar */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          WebkitAppRegion: 'drag',
        }}
      >
        <Toolbar variant="dense" sx={{ minHeight: 48 }}>
          <Typography variant="h6" sx={{ flexGrow: 1, fontSize: '0.9rem', fontWeight: 600 }}>
            AI Language Translator
          </Typography>

          <Box sx={{ WebkitAppRegion: 'no-drag', display: 'flex', gap: 1 }}>
            <IconButton
              size="small"
              onClick={() => setCurrentView('translator')}
              color={currentView === 'translator' ? 'primary' : 'default'}
            >
              <Typography variant="body2">🌐</Typography>
            </IconButton>
            <IconButton
              size="small"
              onClick={() => setCurrentView('history')}
              color={currentView === 'history' ? 'primary' : 'default'}
            >
              <HistoryIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => setCurrentView('favorites')}
              color={currentView === 'favorites' ? 'primary' : 'default'}
            >
              <StarIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => setCurrentView('settings')}
              color={currentView === 'settings' ? 'primary' : 'default'}
            >
              <SettingsIcon fontSize="small" />
            </IconButton>

            <Box sx={{ width: 1, bgcolor: 'rgba(255, 255, 255, 0.1)', mx: 1 }} />

            <IconButton size="small" onClick={() => window.electronAPI.minimizeWindow()}>
              <MinimizeIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => window.electronAPI.maximizeWindow()}>
              <MaximizeIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => window.electronAPI.closeWindow()}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        <Container maxWidth="xl" sx={{ py: 3, height: '100%' }}>
          {renderView()}
        </Container>
      </Box>

      {/* Update Notifications */}
      <Snackbar
        open={updateAvailable}
        autoHideDuration={6000}
        onClose={() => setUpdateAvailable(false)}
      >
        <Alert severity="info" onClose={() => setUpdateAvailable(false)}>
          A new update is available and will be downloaded in the background.
        </Alert>
      </Snackbar>

      <Snackbar
        open={updateDownloaded}
        onClose={() => setUpdateDownloaded(false)}
      >
        <Alert
          severity="success"
          action={
            <IconButton size="small" color="inherit" onClick={handleInstallUpdate}>
              Install Now
            </IconButton>
          }
        >
          Update downloaded! Click to restart and install.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default App;
