module.exports = {
  packagerConfig: {
    name: 'AI Language Translator',
    executableName: 'ai-translator',
    icon: './assets/icon',
    asar: true,
    extraResource: [
      './assets'
    ],
    win32metadata: {
      CompanyName: 'AI Language Translator Team',
      FileDescription: 'Real-time AI Language Translator',
      OriginalFilename: 'ai-translator.exe',
      ProductName: 'AI Language Translator',
      InternalName: 'AI Language Translator'
    }
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'AILanguageTranslator',
        setupIcon: './assets/icon.ico',
        loadingGif: './assets/installing.gif',
        iconUrl: 'https://example.com/icon.ico',
        setupExe: 'AILanguageTranslatorSetup.exe',
        certificateFile: process.env.WINDOWS_CERTIFICATE_FILE,
        certificatePassword: process.env.WINDOWS_CERTIFICATE_PASSWORD,
      }
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['win32']
    }
  ],
  publishers: [
    {
      name: '@electron-forge/publisher-github',
      config: {
        repository: {
          owner: 'your-github-username',
          name: 'ai-language-translator-realtime'
        },
        prerelease: false,
        draft: true
      }
    }
  ]
};
