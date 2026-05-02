import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, translations } from './translations';
import { getDocumentDirection, useDocumentLanguage } from '@/shared/hooks/useDocumentLanguage';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.en;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function getInitialLanguage(): Language {
  try {
    const savedLang = localStorage.getItem('gis_lang');
    if (savedLang === 'en' || savedLang === 'ar') {
      return savedLang;
    }
  } catch {
    // Ignore storage failures and fall back to English.
  }

  return 'en';
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('gis_lang', lang);
    } catch {
      // Ignore storage failures and keep the in-memory language state.
    }
  };

  useDocumentLanguage(language);

  const value = {
    language,
    setLanguage,
    t: translations[language],
    dir: getDocumentDirection(language),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
