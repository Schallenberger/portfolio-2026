export type Language = "pt" | "en";

export type I18nText = {
  pt: string;
  en: string;
};

export function normalizeLanguage(value: string | null | undefined): Language {
  if (!value) return "pt";
  const v = value.toLowerCase();
  if (v.startsWith("en")) return "en";
  return "pt";
}

