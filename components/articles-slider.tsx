"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Calendar, User } from "lucide-react"
import Link from "next/link"

interface Article {
  id: string
  title: {
    uz: string
    ru: string
    en: string
  }
  excerpt: {
    uz: string
    ru: string
    en: string
  }
  author: string
  date: string
  readTime: string
  category: string
  views: number
  likes: number
}

interface ArticlesSliderProps {
  articles: Article[]
  language: "uz" | "ru" | "en"
}

export default function ArticlesSlider({ articles, language }: ArticlesSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 3

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(articles.length / itemsPerView))
  }

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + Math.ceil(articles.length / itemsPerView)) % Math.ceil(articles.length / itemsPerView),
    )
  }

  const visibleArticles = articles.slice(currentIndex * itemsPerView, (currentIndex + 1) * itemsPerView)

  return (
    <div className="relative">
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleArticles.map((article) => (
          <Link key={article.id} href={`/blog/${article.id}`}>
            <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full">
              {/* Category Badge */}
              <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                {article.category}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col h-full">
                {/* Title */}
                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {article.title[language]}
                </h3>

                {/* Excerpt */}
                <p className="text-foreground/70 text-sm mb-4 line-clamp-3 flex-grow">{article.excerpt[language]}</p>

                {/* Meta */}
                <div className="pt-4 border-t border-border space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <User className="w-3 h-3" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>{article.date}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Navigation */}
      {Math.ceil(articles.length / itemsPerView) > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-8 md:-translate-x-12 lg:-translate-x-16 w-8 h-8 sm:w-10 sm:h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:shadow-lg transition-all z-10"
            aria-label="Previous"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-8 md:translate-x-12 lg:translate-x-16 w-8 h-8 sm:w-10 sm:h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:shadow-lg transition-all z-10"
            aria-label="Next"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </>
      )}

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: Math.ceil(articles.length / itemsPerView) }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === currentIndex ? "bg-primary w-6" : "bg-muted hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
