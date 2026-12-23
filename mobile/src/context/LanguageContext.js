import React, { createContext, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TRANSLATIONS } from "../constants/translations";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    loadStoredLanguage();
  }, []);

  const loadStoredLanguage = async () => {
    try {
      const stored = await AsyncStorage.getItem("app_language");
      if (stored && ["en", "hi", "kn", "mr"].includes(stored)) {
        setLanguage(stored);
      }
    } catch (err) {
      console.warn("Failed to load language", err);
    }
  };

  const changeLanguage = async (langCode) => {
    if (["en", "hi", "kn", "mr"].includes(langCode)) {
      setLanguage(langCode);
      await AsyncStorage.setItem("app_language", langCode);
    }
  };

  const t = (key) => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export default LanguageContext;
