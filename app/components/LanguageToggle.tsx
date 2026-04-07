"use client";

import type { Language } from "../lib/i18n";

export function LanguageToggle({
  lang,
  onChange,
}: {
  lang: Language;
  onChange: (next: Language) => void;
}) {
  return (
    <div className="langToggle">
      <button
        type="button"
        className="langBtn"
        aria-pressed={lang === "pt"}
        onClick={() => onChange("pt")}
      >
        PT
      </button>
      <button
        type="button"
        className="langBtn"
        aria-pressed={lang === "en"}
        onClick={() => onChange("en")}
      >
        EN
      </button>
    </div>
  );
}
