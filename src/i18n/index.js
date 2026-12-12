import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translations
import en from './locales/en.json';
import es from './locales/es.json';

const resources = {
  en: {
    translation: en
  },
  es: {
    translation: es
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    // First visit is always in English; afterwards the visitor's own
    // choice (saved in localStorage) wins. The browser language is not
    // used, so the EN/ES toggle always has one language selected.
    fallbackLng: 'en',
    supportedLngs: ['en', 'es'],
    load: 'languageOnly',
    debug: false,
    
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
      // Older visits may have stored a regional code such as "en-US".
      convertDetectedLanguage: (lng) => lng.split('-')[0],
    }
  });

const syncHtmlLang = (lng) => {
  document.documentElement.lang = (lng || 'en').split('-')[0];
};
syncHtmlLang(i18n.resolvedLanguage);
i18n.on('languageChanged', syncHtmlLang);

export default i18n;
