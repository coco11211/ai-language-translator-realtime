# AI Language Translator - Real-time Translation for Windows 11

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Windows%2011-blue)
![Electron](https://img.shields.io/badge/Electron-28.0.0-blue)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3.2-blue)

A production-ready, feature-rich Windows 11 desktop application for real-time language translation powered by AI.

[Features](#features) • [Installation](#installation) • [Usage](#usage) • [Development](#development) • [Building](#building) • [License](#license)

</div>

---

## ✨ Features

### 🌐 **Real-time Translation**
- Instant translation as you type with intelligent debouncing
- Support for 30+ languages
- Auto-detect source language
- Swap languages with one click

### 🎤 **Voice Capabilities**
- **Speech-to-Text**: Voice input for hands-free translation
- **Text-to-Speech**: Listen to translations in natural voices
- Multi-language voice support

### 🤖 **Multiple AI Providers**
- **Google Cloud Translation API** - Enterprise-grade translation
- **DeepL API** - High-quality neural machine translation
- **OpenAI GPT** - Context-aware AI translation
- **Demo Mode** - Works without API keys for testing

### 💾 **Smart Storage**
- **Translation History** - Automatically saves all translations
- **Favorites** - Bookmark important translations
- **Search** - Quickly find past translations
- Stores up to 100 recent translations

### ⚙️ **Windows 11 Integration**
- **System Tray** - Minimize to tray, quick access
- **Global Shortcuts** - `Ctrl+Shift+T` for quick translate
- **Auto-updates** - Seamless background updates
- **Acrylic Background** - Native Windows 11 blur effects
- **Modern UI** - Material Design with dark theme

### 🎨 **Beautiful Interface**
- Modern Material-UI design
- Dark theme optimized for Windows 11
- Responsive layout
- Character counters
- Copy to clipboard with one click

### 🔒 **Privacy & Security**
- All data stored locally on your device
- No tracking or analytics
- Optional API key storage (encrypted)
- Sandboxed renderer process

---

## 📦 Installation

### Prerequisites

- **Windows 11** (recommended) or Windows 10
- **Node.js** 18+ and npm (for development)

### For End Users

1. Download the latest release from [Releases](https://github.com/your-repo/releases)
2. Run `AILanguageTranslatorSetup.exe`
3. Follow the installation wizard
4. Launch from Start Menu or Desktop shortcut

### For Developers

```bash
# Clone the repository
git clone https://github.com/your-username/ai-language-translator-realtime.git
cd ai-language-translator-realtime

# Install dependencies
npm install

# Start in development mode
npm start
```

---

## 🚀 Usage

### Basic Translation

1. Launch the application
2. Select source and target languages (or use auto-detect)
3. Type or paste text in the source panel
4. Translation appears instantly in real-time
5. Click icons to copy, speak, or favorite translations

### Voice Input

1. Enable voice in **Settings**
2. Click the microphone icon in the translator
3. Speak clearly in your source language
4. Text will be transcribed and translated automatically

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Shift+T` | Open translator / Focus input |
| `Ctrl+Shift+H` | Show/Hide window |

### Settings & API Keys

The app works in **Demo Mode** without API keys but has limited translations.

For full functionality:

1. Click **Settings** (gear icon)
2. Enter your API key from:
   - [Google Cloud Translation](https://cloud.google.com/translate)
   - [DeepL API](https://www.deepl.com/pro-api)
   - [OpenAI](https://platform.openai.com/api-keys)
3. Click **Save Settings**

**API Key Detection:**
- Starts with `AIza` → Google Translate
- Contains `-` and 30+ chars → DeepL
- Starts with `sk-` → OpenAI
- None → Demo Mode

---

## 🛠️ Development

### Project Structure

```
ai-language-translator-realtime/
├── src/
│   ├── main/              # Electron main process
│   │   ├── main.ts        # App entry, window management
│   │   └── preload.ts     # IPC bridge (context isolation)
│   └── renderer/          # React renderer process
│       ├── components/    # UI components
│       │   ├── TranslatorPanel.tsx
│       │   ├── HistoryPanel.tsx
│       │   ├── FavoritesPanel.tsx
│       │   └── SettingsPanel.tsx
│       ├── services/      # Business logic
│       │   └── translationService.ts
│       ├── constants/     # App constants
│       │   └── languages.ts
│       ├── App.tsx        # Root component
│       └── index.tsx      # React entry
├── assets/                # Icons and images
├── dist/                  # Compiled output
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript config
├── webpack.config.js      # Webpack bundler config
├── forge.config.js        # Electron Forge config
└── electron-builder.yml   # Electron Builder config
```

### Tech Stack

- **Framework**: Electron 28
- **UI**: React 18 + TypeScript
- **UI Library**: Material-UI (MUI) 5
- **Bundler**: Webpack 5
- **State**: React Hooks
- **Storage**: electron-store
- **Updates**: electron-updater
- **Logging**: electron-log

### Available Scripts

```bash
# Development
npm start              # Start app in dev mode
npm run build          # Build TypeScript + Webpack
npm run build:dev      # Build in development mode

# Production
npm run package        # Package app (no installer)
npm run make           # Create installer
npm run publish        # Publish to GitHub releases

# Code Quality
npm run lint           # Run ESLint
npm test              # Run tests
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
GOOGLE_TRANSLATE_API_KEY=your_key_here
DEEPL_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
AUTO_UPDATE_URL=https://your-update-server.com
WINDOWS_CERTIFICATE_FILE=path/to/cert.pfx
WINDOWS_CERTIFICATE_PASSWORD=your_password
```

---

## 📦 Building for Production

### Building the Installer

```bash
# Install dependencies
npm install

# Build the application
npm run build

# Create Windows installer
npm run make
```

This will create:
- `release/AILanguageTranslatorSetup.exe` - NSIS installer
- `release/AILanguageTranslator-Portable.exe` - Portable version
- `release/AILanguageTranslator-win32-x64.zip` - Zipped package

### Code Signing (Optional)

For production releases, sign your executable:

1. Get a code signing certificate
2. Set environment variables:
   ```env
   WINDOWS_CERTIFICATE_FILE=cert.pfx
   WINDOWS_CERTIFICATE_PASSWORD=yourpassword
   ```
3. Build with `npm run make`

### Auto-Updates

The app supports auto-updates via electron-updater:

1. Host releases on GitHub Releases
2. Set up GitHub token for publishing
3. Run `npm run publish` to release new versions
4. App will auto-check for updates on launch

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Translation works in all language pairs
- [ ] Voice input captures speech correctly
- [ ] Voice output speaks in correct language
- [ ] History saves and searches properly
- [ ] Favorites add/remove correctly
- [ ] Settings persist after restart
- [ ] System tray menu works
- [ ] Global shortcuts function
- [ ] Window minimize/maximize/close
- [ ] Auto-update notification appears
- [ ] Copy to clipboard works
- [ ] Demo mode works without API key

### Automated Testing

```bash
npm test
```

---

## 🎯 Roadmap

Future enhancements planned:

- [ ] Offline translation models
- [ ] Document translation (PDF, DOCX)
- [ ] Screenshot OCR + translate
- [ ] Multi-language conversation mode
- [ ] Browser extension integration
- [ ] Mobile companion app
- [ ] Custom dictionary/glossary
- [ ] Translation memory (TM)
- [ ] Batch file translation
- [ ] Dark/Light theme toggle

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Contribution Guidelines

- Follow TypeScript best practices
- Maintain consistent code style (use ESLint)
- Add comments for complex logic
- Test thoroughly on Windows 11
- Update README if adding features

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Electron](https://www.electronjs.org/) - Desktop app framework
- [React](https://reactjs.org/) - UI library
- [Material-UI](https://mui.com/) - Component library
- [Google Cloud Translation](https://cloud.google.com/translate) - Translation API
- [DeepL](https://www.deepl.com/) - Neural translation
- [OpenAI](https://openai.com/) - AI-powered translation

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-username/ai-language-translator-realtime/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/ai-language-translator-realtime/discussions)
- **Email**: support@example.com

---

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/your-username/ai-language-translator-realtime?style=social)
![GitHub forks](https://img.shields.io/github/forks/your-username/ai-language-translator-realtime?style=social)
![GitHub issues](https://img.shields.io/github/issues/your-username/ai-language-translator-realtime)
![GitHub pull requests](https://img.shields.io/github/issues-pr/your-username/ai-language-translator-realtime)

---

<div align="center">

**Made with ❤️ for Windows 11**

[⬆ Back to Top](#ai-language-translator---real-time-translation-for-windows-11)

</div>
