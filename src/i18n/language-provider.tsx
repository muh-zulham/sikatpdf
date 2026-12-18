"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";

import { dictionaries, type Dictionary, type Locale } from "./config";

interface LanguageContextValue {
  locale: Locale;
  dictionary: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  locale: Locale;
  children: ReactNode;
}

export function LanguageProvider({
  locale,
  children,
}: LanguageProviderProps) {
  const value = useMemo(
    () => ({
      locale,
      dictionary: dictionaries[locale],
    }),
    [locale]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
