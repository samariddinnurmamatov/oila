"use client"

import { useState, useEffect } from "react"

type Language = "uz" | "ru" | "en"

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>("uz")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load language from localStorage on mount
    const savedLanguage = localStorage.getItem("language") as Language | null
    if (savedLanguage && ["uz", "ru", "en"].includes(savedLanguage)) {
      setLanguageState(savedLanguage)
    } else {
      // Try to detect browser language
      const browserLang = navigator.language.toLowerCase()
      if (browserLang.startsWith("ru")) {
        setLanguageState("ru")
      } else if (browserLang.startsWith("en")) {
        setLanguageState("en")
      } else {
        setLanguageState("uz")
      }
    }
    setIsLoading(false)
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
    // Update html lang attribute
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang
    }
  }

  return { language, setLanguage, isLoading }
}

