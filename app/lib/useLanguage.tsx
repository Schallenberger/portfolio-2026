"use client";

import { useEffect, useMemo, useState } from "react";

import { normalizeLanguage, type Language } from "./i18n";

const STORAGE_KEY = "portfolio.lang";

export function useLanguage() {
  const [lang, setLang] = useState<Language>("pt");

  useEffect(() => {
    const stored = globalThis.localStorage?.getItem(STORAGE_KEY);
    if (stored) {
      setLang(normalizeLanguage(stored));
      return;
    }
    setLang(normalizeLanguage(globalThis.navigator?.language));
  }, []);

  const api = useMemo(
    () => ({
      lang,
      setLang: (next: Language) => {
        setLang(next);
        try {
          globalThis.localStorage?.setItem(STORAGE_KEY, next);
        } catch {
          // ignore
        }
      },
      toggle: () => {
        const next = lang === "pt" ? "en" : "pt";
        setLang(next);
        try {
          globalThis.localStorage?.setItem(STORAGE_KEY, next);
        } catch {
          // ignore
        }
      },
    }),
    [lang],
  );

  return api;
}

