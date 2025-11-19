import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  IconButton,
  Divider,
  Chip,
  TextField,
  InputAdornment,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  ContentCopy as CopyIcon,
  Search as SearchIcon,
} from '@mui/icons-material';

interface Favorite {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
}

const FavoritesPanel: React.FC = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [filteredFavorites, setFilteredFavorites] = useState<Favorite[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredFavorites(favorites);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = favorites.filter(
        (item) =>
          item.sourceText.toLowerCase().includes(query) ||
          item.translatedText.toLowerCase().includes(query)
      );
      setFilteredFavorites(filtered);
    }
  }, [searchQuery, favorites]);

  const loadFavorites = async () => {
    const data = await window.electronAPI.getFavorites();
    setFavorites(data);
    setFilteredFavorites(data);
  };

  const handleRemove = async (id: string) => {
    await window.electronAPI.removeFavorite(id);
    await loadFavorites();
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Favorite Translations
        </Typography>
      </Box>

      {/* Search */}
      {favorites.length > 0 && (
        <TextField
          fullWidth
          size="small"
          placeholder="Search favorites..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      )}

      {/* Favorites List */}
      <Paper elevation={0} sx={{ flexGrow: 1, overflow: 'auto' }}>
        {filteredFavorites.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              p: 4,
            }}
          >
            <Typography variant="h6" color="text.secondary" gutterBottom>
              {searchQuery ? 'No results found' : 'No favorite translations'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {searchQuery
                ? 'Try a different search term'
                : 'Add favorites from the translator to see them here'}
            </Typography>
          </Box>
        ) : (
          <List>
            {filteredFavorites.map((item, index) => (
              <React.Fragment key={item.id}>
                <ListItem
                  sx={{
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' },
                  }}
                >
                  <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip label={item.sourceLang.toUpperCase()} size="small" />
                      <Typography variant="caption" sx={{ alignSelf: 'center' }}>→</Typography>
                      <Chip label={item.targetLang.toUpperCase()} size="small" color="primary" />
                    </Box>
                  </Box>

                  <Box sx={{ width: '100%', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                      {item.sourceText}
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {item.translatedText}
                    </Typography>
                  </Box>

                  <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleCopy(item.sourceText)}
                      title="Copy source"
                    >
                      <CopyIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleCopy(item.translatedText)}
                      title="Copy translation"
                    >
                      <CopyIcon fontSize="small" color="primary" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleRemove(item.id)}
                      title="Remove from favorites"
                      color="error"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </ListItem>
                {index < filteredFavorites.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        )}
      </Paper>
    </Box>
  );
};

export default FavoritesPanel;
