import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { DICTIONARY } from '../constants';
import { ContentDictionary } from '../types';

type Language = 'zh' | 'en';

interface LanguageContextType {
  language: Language;
  content: ContentDictionary;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('zh');

  useEffect(() => {
    // 1. Check URL param
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang');

    if (langParam === 'en' || langParam === 'zh') {
      setLanguageState(langParam);
    } else {
      // 2. Auto-detect browser language if no URL param
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith('zh')) {
        setLanguageState('zh');
      } else {
        setLanguageState('en');
      }
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    
    // Update URL without reload
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.pushState({}, '', url);
  };

  const value = {
    language,
    content: DICTIONARY[language],
    setLanguage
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
