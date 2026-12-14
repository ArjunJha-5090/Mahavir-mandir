"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

import { LANG_COOKIE, type Lang } from "@/lib/lang";

export type { Lang };

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** Pick the string for the current language: t("English", "हिन्दी"). */
  t: <T,>(en: T, hi: T) => T;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    // Remember the choice for a year so the server renders the right language next time.
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  }, []);

  const toggleLang = useCallback(() => setLang(lang === "hi" ? "en" : "hi"), [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(<T,>(en: T, hi: T) => (lang === "hi" ? hi : en), [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
