"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ArticlesSlider from "@/components/articles-slider"
import { articlesData } from "@/data/articles-full-data"
import Link from "next/link"
import { Calendar, User, Clock, Eye, Heart, ArrowRight } from "lucide-react"

const translations = {
  uz: {
    title: "Maqolalar",
    subtitle: "Oila, nikoh va munosabatlar haqida foydali maqolalar",
    featured: "Eng mashhur maqolalar",
    allArticles: "Barcha maqolalar",
    readMore: "To'liq o'qish",
    category: "Kategoriya",
    author: "Muallif",
    date: "Sana",
    readTime: "O'qish vaqti",
    views: "Ko'rildi",
    likes: "Yoqdi",
  },
  ru: {
    title: "Статьи",
    subtitle: "Полезные статьи о семье, браке и отношениях",
    featured: "Самые популярные статьи",
    allArticles: "Все статьи",
    readMore: "Читать полностью",
    category: "Категория",
    author: "Автор",
    date: "Дата",
    readTime: "Время чтения",
    views: "Просмотры",
    likes: "Лайки",
  },
  en: {
    title: "Articles",
    subtitle: "Useful articles about family, marriage and relationships",
    featured: "Most Popular Articles",
    allArticles: "All Articles",
    readMore: "Read More",
    category: "Category",
    author: "Author",
    date: "Date",
    readTime: "Read Time",
    views: "Views",
    likes: "Likes",
  },
}

export default function ArticlesPage() {
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const t = translations[language]

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as "uz" | "ru" | "en" | null
    if (savedLanguage && ["uz", "ru", "en"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
      document.documentElement.lang = savedLanguage
    }
  }, [])

  const categories = Array.from(new Set(articlesData.map((article) => article.category)))

  const filteredArticles =
    selectedCategory === "all"
      ? articlesData
      : articlesData.filter((article) => article.category === selectedCategory)

  const sortedArticles = [...filteredArticles].sort((a, b) => b.views - a.views)

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />

        <main className="flex-1">
          {/* Hero */}
          <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t.title}</h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-4">{t.subtitle}</p>
              </div>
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
                  ? "Eng ko'p o'qilgan va yoqtirilgan maqolalar"
                  : language === "ru"
                    ? "Наиболее читаемые и популярные статьи"
                    : "Most read and liked articles"}
              </p>
              <ArticlesSlider articles={articlesData as any} language={language} />
            </div>
          </section>

          {/* Category Filter */}
          <section className="py-8 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`px-6 py-2 rounded-full transition-all ${
                    selectedCategory === "all"
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-card border border-border hover:bg-muted"
                  }`}
                >
                  {language === "uz" ? "Barchasi" : language === "ru" ? "Все" : "All"}
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2 rounded-full transition-all ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-card border border-border hover:bg-muted"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* All Articles */}
          <section className="py-16 md:py-24 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-center">
                {t.allArticles}
              </h2>
              <p className="text-muted-foreground text-lg text-center mb-12">
                {language === "uz"
                  ? "Barcha maqolalarni ko'rib chiqing"
                  : language === "ru"
                    ? "Просмотрите все статьи"
                    : "Browse all articles"}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedArticles.map((article) => (
                  <Link key={article.id} href={`/blog/${article.id}`}>
                    <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full flex flex-col">
                      {/* Thumbnail */}
                      <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
                        <img
                          src={article.thumbnail || "/placeholder.svg"}
                          alt={article.title[language]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                          {article.category}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {article.title[language]}
                        </h3>

                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">
                          {article.excerpt[language]}
                        </p>

                        {/* Meta Info */}
                        <div className="space-y-2 pt-4 border-t border-border">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <User className="w-4 h-4" />
                            <span>{article.author}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{article.date}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{article.readTime}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Eye className="w-4 h-4" />
                                <span>{article.views}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Heart className="w-4 h-4" />
                                <span>{article.likes}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Read More */}
                        <div className="mt-4 pt-4 border-t border-border">
                          <button className="text-primary hover:text-secondary transition-colors group/btn flex items-center gap-2 text-sm font-semibold">
                            <span>{t.readMore}</span>
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer language={language} />
      </div>
    </div>
  )
}

