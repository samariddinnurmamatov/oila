"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, Moon, Sun, Menu, X } from "lucide-react"
import LanguageSwitcher from "@/components/language-switcher"

interface HeaderProps {
  language: "uz" | "ru" | "en"
  setLanguage: (lang: "uz" | "ru" | "en") => void
  isDark: boolean
  setIsDark: (dark: boolean) => void
}

const navTranslations = {
  uz: {
    home: "Bosh sahifa",
    books: "Kitoblar",
    audio: "Audio",
    articles: "Maqolalar",
    quiz: "Test",
    about: "Biz haqida",
  },
  ru: {
    home: "Главная",
    books: "Книги",
    audio: "Аудио",
    articles: "Статьи",
    quiz: "Тест",
    about: "О нас",
  },
  en: {
    home: "Home",
    books: "Books",
    audio: "Audio",
    articles: "Articles",
    quiz: "Quiz",
    about: "About",
  },
}

export default function Header({ language, setLanguage, isDark, setIsDark }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const t = navTranslations[language]

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-smooth">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="hidden sm:inline font-serif text-xl font-bold text-primary">Baxtiyor Oila</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {["home", "books", "audio", "articles", "quiz", "about"].map((item) => (
              <Link
                key={item}
                href={item === "home" ? "/" : `/${item}`}
                className="text-foreground hover:text-primary transition-smooth font-medium text-sm"
              >
                {t[item as keyof typeof t]}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <LanguageSwitcher language={language} setLanguage={setLanguage} />

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-smooth"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border">
            {["home", "books", "audio", "articles", "quiz", "about"].map((item) => (
              <Link
                key={item}
                href={item === "home" ? "/" : `/${item}`}
                className="block px-4 py-2 text-foreground hover:bg-muted transition-smooth"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t[item as keyof typeof t]}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
