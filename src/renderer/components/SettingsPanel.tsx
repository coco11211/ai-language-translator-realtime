import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Switch,
  FormControlLabel,
  Button,
  Divider,
  Alert,
  Link,
} from '@mui/material';
import { Save as SaveIcon } from '@mui/icons-material';

interface SettingsPanelProps {
  settings: any;
  onSave: (settings: any) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSave }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleChange = (key: string, value: any) => {
    setLocalSettings({ ...localSettings, [key]: value });
    setSaved(false);
  };

  const handleSave = () => {
    onSave(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
        Settings
      </Typography>

      <Paper elevation={0} sx={{ p: 3, flexGrow: 1, overflow: 'auto' }}>
        <Box sx={{ maxWidth: 600 }}>
          {/* API Configuration */}
          <Typography variant="h6" gutterBottom>
            Translation API
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Configure your translation service API key. This app supports multiple providers.
          </Typography>

          <TextField
            fullWidth
            label="API Key"
            type="password"
            value={localSettings.apiKey}
            onChange={(e) => handleChange('apiKey', e.target.value)}
            sx={{ mb: 1 }}
            helperText="Leave empty to use the free demo mode (limited features)"
          />

          <Alert severity="info" sx={{ mb: 3 }}>
            Get your free API key from{' '}
            <Link href="#" onClick={(e) => e.preventDefault()}>
              Google Cloud Translation
            </Link>
            ,{' '}
            <Link href="#" onClick={(e) => e.preventDefault()}>
              DeepL
            </Link>
            , or{' '}
            <Link href="#" onClick={(e) => e.preventDefault()}>
              OpenAI
            </Link>
          </Alert>

          <Divider sx={{ my: 3 }} />

          {/* Translation Settings */}
          <Typography variant="h6" gutterBottom>
            Translation Preferences
          </Typography>

          <FormControlLabel
            control={
              <Switch
                checked={localSettings.autoDetect}
                onChange={(e) => handleChange('autoDetect', e.target.checked)}
              />
            }
            label="Auto-detect source language"
            sx={{ mb: 2, display: 'block' }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={localSettings.saveHistory}
                onChange={(e) => handleChange('saveHistory', e.target.checked)}
              />
            }
            label="Save translation history"
            sx={{ mb: 2, display: 'block' }}
          />

          <Divider sx={{ my: 3 }} />

          {/* Voice Settings */}
          <Typography variant="h6" gutterBottom>
            Voice Features
          </Typography>

          <FormControlLabel
            control={
              <Switch
                checked={localSettings.voiceEnabled}
                onChange={(e) => handleChange('voiceEnabled', e.target.checked)}
              />
            }
            label="Enable voice input and text-to-speech"
            sx={{ mb: 2, display: 'block' }}
          />

          <Divider sx={{ my: 3 }} />

          {/* About */}
          <Typography variant="h6" gutterBottom>
            About
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            AI Language Translator v1.0.0
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            A production-ready Windows 11 application for real-time language translation powered by AI.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Features: Real-time translation, Voice input/output, Translation history, Favorites, Auto-updates
          </Typography>

          {/* Save Button */}
          <Box sx={{ mt: 4 }}>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSave}
              size="large"
            >
              Save Settings
            </Button>
            {saved && (
              <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
                Settings saved successfully!
              </Typography>
            )}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default SettingsPanel;
