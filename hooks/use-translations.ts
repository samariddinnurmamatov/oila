"use client"

import { type translations, type Language, getTranslation } from "@/lib/translations"

export function useTranslations(language: Language) {
  return {
    t: (key: keyof typeof translations) => getTranslation(key, language),
    language,
  }
}
