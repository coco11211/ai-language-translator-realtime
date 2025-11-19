import axios from 'axios';

// Demo translation function (when no API key is provided)
const demoTranslate = (text: string, targetLang: string): string => {
  // Simple demo translations for common phrases
  const demoTranslations: { [key: string]: { [lang: string]: string } } = {
    hello: {
      es: 'Hola',
      fr: 'Bonjour',
      de: 'Hallo',
      it: 'Ciao',
      pt: 'Olá',
      ja: 'こんにちは',
      zh: '你好',
      ko: '안녕하세요',
      ru: 'Привет',
      ar: 'مرحبا',
    },
    'how are you': {
      es: '¿Cómo estás?',
      fr: 'Comment allez-vous?',
      de: 'Wie geht es dir?',
      it: 'Come stai?',
      pt: 'Como você está?',
      ja: 'お元気ですか？',
      zh: '你好吗？',
      ko: '어떻게 지내세요?',
      ru: 'Как дела?',
      ar: 'كيف حالك؟',
    },
    goodbye: {
      es: 'Adiós',
      fr: 'Au revoir',
      de: 'Auf Wiedersehen',
      it: 'Arrivederci',
      pt: 'Adeus',
      ja: 'さようなら',
      zh: '再见',
      ko: '안녕히 가세요',
      ru: 'До свидания',
      ar: 'وداعا',
    },
    'thank you': {
      es: 'Gracias',
      fr: 'Merci',
      de: 'Danke',
      it: 'Grazie',
      pt: 'Obrigado',
      ja: 'ありがとう',
      zh: '谢谢',
      ko: '감사합니다',
      ru: 'Спасибо',
      ar: 'شكرا',
    },
  };

  const lowerText = text.toLowerCase().trim();
  if (demoTranslations[lowerText] && demoTranslations[lowerText][targetLang]) {
    return demoTranslations[lowerText][targetLang];
  }

  return `[Demo Mode] Translation of "${text}" to ${targetLang.toUpperCase()}`;
};

// Translate using Google Cloud Translation API
const translateWithGoogle = async (
  text: string,
  sourceLang: string,
  targetLang: string,
  apiKey: string
): Promise<string> => {
  try {
    const response = await axios.post(
      `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`,
      {
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text',
      }
    );

    return response.data.data.translations[0].translatedText;
  } catch (error) {
    throw new Error('Google Translation API error');
  }
};

// Translate using DeepL API
const translateWithDeepL = async (
  text: string,
  sourceLang: string,
  targetLang: string,
  apiKey: string
): Promise<string> => {
  try {
    const response = await axios.post(
      'https://api-free.deepl.com/v2/translate',
      null,
      {
        params: {
          auth_key: apiKey,
          text: text,
          source_lang: sourceLang.toUpperCase(),
          target_lang: targetLang.toUpperCase(),
        },
      }
    );

    return response.data.translations[0].text;
  } catch (error) {
    throw new Error('DeepL API error');
  }
};

// Translate using OpenAI GPT
const translateWithOpenAI = async (
  text: string,
  sourceLang: string,
  targetLang: string,
  apiKey: string
): Promise<string> => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a professional translator. Translate the following text from ${sourceLang} to ${targetLang}. Only provide the translation, no explanations.`,
          },
          {
            role: 'user',
            content: text,
          },
        ],
        temperature: 0.3,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    throw new Error('OpenAI API error');
  }
};

// Main translation function
export const translateText = async (
  text: string,
  sourceLang: string,
  targetLang: string,
  apiKey?: string
): Promise<string> => {
  if (!text.trim()) {
    return '';
  }

  // Demo mode if no API key
  if (!apiKey || apiKey.trim() === '') {
    return demoTranslate(text, targetLang);
  }

  try {
    // Try Google first (most common)
    if (apiKey.startsWith('AIza')) {
      return await translateWithGoogle(text, sourceLang, targetLang, apiKey);
    }
    // DeepL API key format
    else if (apiKey.includes('-') && apiKey.length > 30) {
      return await translateWithDeepL(text, sourceLang, targetLang, apiKey);
    }
    // OpenAI API key format
    else if (apiKey.startsWith('sk-')) {
      return await translateWithOpenAI(text, sourceLang, targetLang, apiKey);
    }
    // Default to demo mode
    else {
      return demoTranslate(text, targetLang);
    }
  } catch (error) {
    console.error('Translation error:', error);
    // Fallback to demo mode on error
    return demoTranslate(text, targetLang);
  }
};

// Detect language
export const detectLanguage = async (text: string, apiKey?: string): Promise<string> => {
  if (!apiKey || apiKey.trim() === '') {
    // Simple heuristic detection for demo mode
    const hasJapanese = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(text);
    const hasChinese = /[\u4E00-\u9FFF]/.test(text);
    const hasKorean = /[\uAC00-\uD7AF]/.test(text);
    const hasArabic = /[\u0600-\u06FF]/.test(text);
    const hasCyrillic = /[\u0400-\u04FF]/.test(text);

    if (hasJapanese) return 'ja';
    if (hasChinese) return 'zh';
    if (hasKorean) return 'ko';
    if (hasArabic) return 'ar';
    if (hasCyrillic) return 'ru';

    return 'en'; // Default to English
  }

  try {
    // Google Cloud Translation API detection
    if (apiKey.startsWith('AIza')) {
      const response = await axios.post(
        `https://translation.googleapis.com/language/translate/v2/detect?key=${apiKey}`,
        {
          q: text,
        }
      );
      return response.data.data.detections[0][0].language;
    }

    return 'en';
  } catch (error) {
    console.error('Language detection error:', error);
    return 'en';
  }
};
