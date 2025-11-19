import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  CircularProgress,
  Typography,
  Divider,
  Tooltip,
  Grid,
} from '@mui/material';
import {
  SwapHoriz as SwapIcon,
  ContentCopy as CopyIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  VolumeUp as VolumeUpIcon,
  Mic as MicIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';
import { translateText, detectLanguage } from '../services/translationService';
import { LANGUAGES } from '../constants/languages';

interface TranslatorPanelProps {
  settings: any;
}

const TranslatorPanel: React.FC<TranslatorPanelProps> = ({ settings }) => {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('es');
  const [isTranslating, setIsTranslating] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const translationTimeout = useRef<NodeJS.Timeout | null>(null);

  // Focus input on component mount
  useEffect(() => {
    inputRef.current?.focus();

    window.electronAPI.onFocusInput(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.electronAPI.removeAllListeners('focus-input');
    };
  }, []);

  // Real-time translation with debounce
  useEffect(() => {
    if (sourceText.trim() === '') {
      setTranslatedText('');
      return;
    }

    if (translationTimeout.current) {
      clearTimeout(translationTimeout.current);
    }

    translationTimeout.current = setTimeout(async () => {
      await performTranslation();
    }, 500); // 500ms debounce

    return () => {
      if (translationTimeout.current) {
        clearTimeout(translationTimeout.current);
      }
    };
  }, [sourceText, sourceLang, targetLang]);

  const performTranslation = async () => {
    if (!sourceText.trim()) return;

    setIsTranslating(true);
    try {
      let detectedLang = sourceLang;

      // Detect language if auto-detect is enabled
      if (sourceLang === 'auto' && settings.autoDetect) {
        detectedLang = await detectLanguage(sourceText);
      }

      const result = await translateText(
        sourceText,
        detectedLang === 'auto' ? 'en' : detectedLang,
        targetLang,
        settings.apiKey
      );

      setTranslatedText(result);

      // Save to history if enabled
      if (settings.saveHistory) {
        await window.electronAPI.saveTranslation({
          id: Date.now().toString(),
          sourceText,
          translatedText: result,
          sourceLang: detectedLang,
          targetLang,
          timestamp: Date.now(),
        });
      }
    } catch (error) {
      console.error('Translation error:', error);
      setTranslatedText('Translation error. Please check your API key in settings.');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwapLanguages = () => {
    if (sourceLang !== 'auto') {
      const temp = sourceLang;
      setSourceLang(targetLang);
      setTargetLang(temp);
      setSourceText(translatedText);
      setTranslatedText(sourceText);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleAddToFavorites = async () => {
    if (!sourceText || !translatedText) return;

    await window.electronAPI.addFavorite({
      id: Date.now().toString(),
      sourceText,
      translatedText,
      sourceLang,
      targetLang,
    });
    setIsFavorite(true);
  };

  const handleClear = () => {
    setSourceText('');
    setTranslatedText('');
    setIsFavorite(false);
  };

  const handleSpeak = (text: string, lang: string) => {
    if (!settings.voiceEnabled) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    speechSynthesis.speak(utterance);
  };

  const handleVoiceInput = () => {
    if (!settings.voiceEnabled) return;

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = sourceLang === 'auto' ? 'en-US' : sourceLang;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSourceText(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Language Selection */}
      <Paper elevation={0} sx={{ p: 2, bgcolor: 'background.paper' }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={5}>
            <FormControl fullWidth size="small">
              <InputLabel>From</InputLabel>
              <Select value={sourceLang} onChange={(e) => setSourceLang(e.target.value)} label="From">
                <MenuItem value="auto">Auto Detect</MenuItem>
                <Divider />
                {LANGUAGES.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={2} sx={{ textAlign: 'center' }}>
            <IconButton onClick={handleSwapLanguages} disabled={sourceLang === 'auto'}>
              <SwapIcon />
            </IconButton>
          </Grid>

          <Grid item xs={5}>
            <FormControl fullWidth size="small">
              <InputLabel>To</InputLabel>
              <Select value={targetLang} onChange={(e) => setTargetLang(e.target.value)} label="To">
                {LANGUAGES.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Translation Area */}
      <Grid container spacing={2} sx={{ flexGrow: 1 }}>
        {/* Source Text */}
        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
          <Paper elevation={0} sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="subtitle2" color="text.secondary">
                Source Text
              </Typography>
              <Box>
                {settings.voiceEnabled && (
                  <Tooltip title="Voice Input">
                    <IconButton size="small" onClick={handleVoiceInput} color={isListening ? 'primary' : 'default'}>
                      <MicIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Clear">
                  <IconButton size="small" onClick={handleClear}>
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            <TextField
              inputRef={inputRef}
              multiline
              fullWidth
              variant="outlined"
              placeholder="Enter text to translate..."
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              sx={{
                flexGrow: 1,
                '& .MuiOutlinedInput-root': {
                  height: '100%',
                  alignItems: 'flex-start',
                },
              }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {sourceText.length} characters
              </Typography>
              {sourceText && (
                <Box>
                  <Tooltip title="Copy">
                    <IconButton size="small" onClick={() => handleCopy(sourceText)}>
                      <CopyIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  {settings.voiceEnabled && (
                    <Tooltip title="Speak">
                      <IconButton size="small" onClick={() => handleSpeak(sourceText, sourceLang)}>
                        <VolumeUpIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Translated Text */}
        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
          <Paper elevation={0} sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column', bgcolor: 'rgba(99, 102, 241, 0.1)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="subtitle2" color="text.secondary">
                Translation
              </Typography>
              {isTranslating && <CircularProgress size={16} />}
            </Box>

            <Box
              sx={{
                flexGrow: 1,
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 1,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                overflow: 'auto',
              }}
            >
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {translatedText || 'Translation will appear here...'}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {translatedText.length} characters
              </Typography>
              {translatedText && (
                <Box>
                  <Tooltip title="Copy">
                    <IconButton size="small" onClick={() => handleCopy(translatedText)}>
                      <CopyIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  {settings.voiceEnabled && (
                    <Tooltip title="Speak">
                      <IconButton size="small" onClick={() => handleSpeak(translatedText, targetLang)}>
                        <VolumeUpIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                  <Tooltip title={isFavorite ? 'Added to Favorites' : 'Add to Favorites'}>
                    <IconButton size="small" onClick={handleAddToFavorites} disabled={isFavorite}>
                      {isFavorite ? <StarIcon fontSize="small" color="primary" /> : <StarBorderIcon fontSize="small" />}
                    </IconButton>
                  </Tooltip>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TranslatorPanel;
