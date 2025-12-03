"use client"

import { useState, useRef, useEffect } from "react"
import { Globe, ChevronDown } from "lucide-react"

interface LanguageSwitcherProps {
  language: "uz" | "ru" | "en"
  setLanguage: (lang: "uz" | "ru" | "en") => void
}

export default function LanguageSwitcher({ language, setLanguage }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const handleLanguageSelect = (lang: "uz" | "ru" | "en") => {
    setLanguage(lang)
    // Save to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("language", lang)
      // Update html lang attribute
      document.documentElement.lang = lang
    }
    setIsOpen(false)
  }

  const languageNames = {
    uz: "O'zbek",
    ru: "Русский",
    en: "English",
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-muted rounded-lg transition-smooth flex items-center gap-1"
        aria-label="Change language"
        aria-expanded={isOpen}
      >
        <Globe className="w-5 h-5" />
        <span className="text-sm font-medium hidden sm:inline">{languageNames[language]}</span>
        <span className="text-sm font-medium sm:hidden">{language.toUpperCase()}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-card border border-border rounded-lg shadow-lg z-50">
          {(["uz", "ru", "en"] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => handleLanguageSelect(lang)}
              className={`block w-full text-left px-4 py-2 text-sm transition-smooth first:rounded-t-lg last:rounded-b-lg ${
                language === lang
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-foreground"
              }`}
            >
              {languageNames[lang]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
