"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import DICTIONARY, { type TranslationKey } from "./dictionary";

export type Lang = "fr" | "ar";

type LanguageContextValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  toggle: () => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      toggle: () => setLang((prev) => (prev === "fr" ? "ar" : "fr")),
      t: (key: TranslationKey) => DICTIONARY[key][lang],
    }),
    [lang],
  );

  return (
    <LanguageContext.Provider value={value}>
      <div dir={value.dir} lang={lang} style={{ display: "contents" }}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage doit être utilisé dans un LanguageProvider");
  return ctx;
}
