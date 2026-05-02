import { useEffect } from "react";
import type { Language } from "@/i18n/translations";

export function getDocumentDirection(language: Language): "ltr" | "rtl" {
  return language === "ar" ? "rtl" : "ltr";
}

export function useDocumentLanguage(language: Language) {
  useEffect(() => {
    document.documentElement.dir = getDocumentDirection(language);
    document.documentElement.lang = language;
  }, [language]);
}