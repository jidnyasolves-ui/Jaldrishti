import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Language, TranslationDictionary } from './types';
import { en } from './translations/en';
import { mr } from './translations/mr';
import { hi } from './translations/hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  tDistrict: (districtName: string) => string;
  tStatus: (status: string) => string;
}

const translations: Record<Language, TranslationDictionary> = {
  en,
  mr,
  hi,
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('jaldrishti-lang');
      if (saved === 'mr' || saved === 'hi' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      // ignore
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('jaldrishti-lang', lang);
    } catch (e) {
      // ignore
    }
  };

  const t = useMemo(() => translations[language] || translations.en, [language]);

  const tDistrict = (districtName: string): string => {
    if (!districtName) return '';
    return t.districts[districtName] || districtName;
  };

  const tStatus = (status: string): string => {
    switch (status?.toLowerCase()) {
      case 'safe':
        return t.common.safe;
      case 'moderate':
        return t.common.moderate;
      case 'warning':
      case 'semi-critical':
        return t.common.warning;
      case 'critical':
      case 'over-exploited':
        return t.common.critical;
      case 'offline':
        return t.common.offline;
      default:
        return status;
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, tDistrict, tStatus }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const useTranslation = useLanguage;
