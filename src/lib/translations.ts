import { Language } from './types';

export interface TranslationData {
  [key: string]: string | TranslationData;
}

const cachedTranslations: { [key in Language]?: TranslationData } = {};

export async function loadTranslations(language: Language): Promise<TranslationData> {
  // Return cached translations if available
  if (cachedTranslations[language]) {
    return cachedTranslations[language]!;
  }

  try {
    const response = await fetch(`/data/translations/${language}.json`);
    if (!response.ok) {
      throw new Error(`Failed to load translations for ${language}: ${response.statusText}`);
    }
    
    const translations = await response.json();
    cachedTranslations[language] = translations;
    return translations;
  } catch (error) {
    console.error(`Error loading translations for ${language}:`, error);
    // Return fallback translations
    return getFallbackTranslations(language);
  }
}

export function getTranslation(
  translations: TranslationData, 
  key: string, 
  fallback?: string
): string {
  const keys = key.split('.');
  let current: string | TranslationData = translations;
  
  for (const k of keys) {
    if (current && typeof current === 'object' && k in current) {
      current = current[k];
    } else {
      return fallback || key;
    }
  }
  
  return typeof current === 'string' ? current : fallback || key;
}

export function createTranslationFunction(translations: TranslationData) {
  return (key: string, fallback?: string) => getTranslation(translations, key, fallback);
}

// Preload both languages for better performance
export async function preloadAllTranslations(): Promise<void> {
  try {
    await Promise.all([
      loadTranslations('en'),
      loadTranslations('th')
    ]);
  } catch (error) {
    console.error('Error preloading translations:', error);
  }
}

function getFallbackTranslations(language: Language): TranslationData {
  const fallbackEn = {
    common: {
      newGame: 'New Game',
      howToPlay: 'How to Play',
      loading: 'Loading...',
      error: 'Error'
    },
    game: {
      title: 'Campus Chaos',
      subtitle: 'The Semester Survival'
    }
  };

  const fallbackTh = {
    common: {
      newGame: 'เกมใหม่',
      howToPlay: 'วิธีเล่น',
      loading: 'กำลังโหลด...',
      error: 'ข้อผิดพลาด'
    },
    game: {
      title: 'Campus Chaos',
      subtitle: 'การเอาตัวรอดในภาคเรียน'
    }
  };

  return language === 'th' ? fallbackTh : fallbackEn;
}