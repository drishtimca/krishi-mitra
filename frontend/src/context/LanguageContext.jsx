import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const DICT = {
  en: {
    brand: 'Krishi Mitra',
    home: 'Home',
    dashboard: 'Dashboard',
    farmers: 'Farmers',
    crops: 'Crops',
    assistant: 'AI Assistant',
    marketplace: 'Marketplace',
    advisory: 'Advisory',
    mandi: 'Weather & Mandi',
    calendar: 'Crop Calendar',
    equipment: 'Equipment',
    schemes: 'Schemes & Forum',
    login: 'Login / Register',
  },
  hi: {
    brand: 'कृषि मित्र',
    home: 'होम',
    dashboard: 'डैशबोर्ड',
    farmers: 'किसान प्रबंधन',
    crops: 'फसल प्रबंधन',
    assistant: 'AI सहायक',
    marketplace: 'बाज़ार',
    advisory: 'फसल सलाह',
    mandi: 'मौसम व मंडी',
    calendar: 'फसल कैलेंडर',
    equipment: 'कृषि यंत्र',
    schemes: 'योजनाएं व मंच',
    login: 'लॉगिन / रजिस्टर',
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem('ff_lang') || 'en');

  const toggleLang = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    localStorage.setItem('ff_lang', next);
    setLang(next);
  };

  const t = (key) => DICT[lang]?.[key] || DICT.en[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);

