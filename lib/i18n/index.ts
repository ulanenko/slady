import en from './translations/en.json';
import ru from './translations/ru.json';
import uk from './translations/uk.json';
import pl from './translations/pl.json';

export const languages = {
  en: { name: 'English', nativeName: 'English', translations: en },
  ru: { name: 'Russian', nativeName: 'Русский', translations: ru },
  uk: { name: 'Ukrainian', nativeName: 'Українська', translations: uk },
  pl: { name: 'Polish', nativeName: 'Polski', translations: pl },
} as const;

export type Language = keyof typeof languages;
export type Translations = typeof en;

export const defaultLanguage: Language = 'ru';

export function getTranslations(lang: Language): Translations {
  return languages[lang].translations;
}

// Helper to get nested translation values
export function t(translations: Translations, key: string): string {
  const keys = key.split('.');
  let value: unknown = translations;
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return key; // Return key if translation not found
    }
  }
  
  return typeof value === 'string' ? value : key;
}
