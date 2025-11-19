# Assets Directory

This directory contains application assets for the AI Language Translator.

## Required Assets

For a production build, please add the following files:

1. **icon.png** (512x512px) - Application icon for Linux/macOS
2. **icon.ico** - Windows application icon (multiple sizes: 16x16, 32x32, 48x48, 256x256)
3. **tray-icon.png** (32x32px) - System tray icon
4. **installing.gif** - Loading animation for Windows installer (optional)

## Creating Icons

You can use tools like:
- [png2icons](https://www.npmjs.com/package/png2icons) - Convert PNG to ICO
- [electron-icon-maker](https://www.npmjs.com/package/electron-icon-maker) - Generate all required icons from a single PNG

Example:
```bash
npm install -g electron-icon-maker
electron-icon-maker --input=icon.png --output=./assets
```

## Placeholder Icons

For development, the application will work without these assets, but you'll see warnings.
The system will fall back to default Electron icons.
