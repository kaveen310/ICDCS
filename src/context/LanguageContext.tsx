"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getDictionary, type Dictionary, type Locale } from "@/i18n";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: getDictionary("en"),
});

const STORAGE_KEY = "icdcs_locale";

function applyLocaleToDocument(loc: Locale) {
  document.documentElement.lang = loc;
  document.body.classList.remove("font-sans", "font-sinhala", "font-tamil");
  if (loc === "si") {
    document.body.classList.add("font-sinhala");
  } else if (loc === "ta") {
    document.body.classList.add("font-tamil");
  } else {
    document.body.classList.add("font-sans");
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved && ["en", "si", "ta"].includes(saved)) {
      setLocaleState(saved);
      applyLocaleToDocument(saved);
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(STORAGE_KEY, next);
    applyLocaleToDocument(next);
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: getDictionary(locale) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
