import type { Language } from "@/i18n/translations";

const localeByLanguage: Record<Language, string> = {
  en: "en-US",
  ar: "ar-EG",
};

function formatDate(
  value: string | number | Date | undefined,
  language: Language,
  options: Intl.DateTimeFormatOptions,
) {
  if (!value) return "";
  try {
    const date = new Date(value);
    if (isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(localeByLanguage[language], options).format(date);
  } catch (e) {
    return "";
  }
}

export function formatShortDate(value: string | number | Date, language: Language) {
  return formatDate(value, language, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatLongDate(value: string | number | Date, language: Language) {
  return formatDate(value, language, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatMonthYear(value: string | number | Date, language: Language) {
  return formatDate(value, language, {
    month: "long",
    year: "numeric",
  });
}