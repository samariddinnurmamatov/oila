"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogGrid from "@/components/blog/blog-grid"
import BlogFilters from "@/components/blog/blog-filters"
import ArticlesSlider from "@/components/articles-slider"
import { articlesData } from "@/data/articles-full-data"

const translations = {
  uz: {
    title: "Oila Haqida Maqolalar",
    subtitle: "Baxtli oila va halol juftlik haqida foydali maslahatlar",
    featured: "Eng so'ngi maqolalar",
  },
  ru: {
    title: "Статьи о семье",
    subtitle: "Полезные советы о счастливой семье и справедливом браке",
    featured: "Последние статьи",
  },
  en: {
    title: "Family Articles",
    subtitle: "Valuable advice on happy families and ethical relationships",
    featured: "Latest Articles",
  },
}

export default function BlogPage() {
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  const t = translations[language]

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as "uz" | "ru" | "en" | null
    if (savedLanguage && ["uz", "ru", "en"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
      document.documentElement.lang = savedLanguage
    }
  }, [])

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />

        <main className="flex-1">
          {/* Hero */}
          <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 fade-in">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">{t.title}</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t.subtitle}</p>
            </div>
          </section>

          {/* Featured Articles Slider */}
          <section className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-center">
                {t.featured}
              </h2>
              <p className="text-muted-foreground text-lg text-center mb-12">
                {language === "uz"
                  ? "Eng so'ngi va eng muhim maqolalar"
                  : language === "ru"
                    ? "Последние и самые важные статьи"
                    : "Latest and most important articles"}
              </p>
              <ArticlesSlider articles={articlesData as any} language={language} />
            </div>
          </section>

          {/* All Articles */}
          <section className="py-16 md:py-24 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-center">
                {language === "uz"
                  ? "Barcha Maqolalar"
                  : language === "ru"
                    ? "Все Статьи"
                    : "All Articles"}
              </h2>
              <p className="text-muted-foreground text-lg text-center mb-12">
                {language === "uz"
                  ? "Barcha maqolalarni ko'rib chiqing va qidiring"
                  : language === "ru"
                    ? "Просмотрите и найдите все статьи"
                    : "Browse and search all articles"}
              </p>
              <BlogFilters
                language={language}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />

              <BlogGrid
                language={language}
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                sortBy={sortBy}
              />
            </div>
          </section>
        </main>

        <Footer language={language} />
      </div>
    </div>
  )
}
