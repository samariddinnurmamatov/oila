"use client"

import { useMemo } from "react"
import Link from "next/link"
import { ArrowRight, Clock, Eye, Heart } from "lucide-react"
import { blogArticles } from "./blog-data"

interface BlogGridProps {
  language: "uz" | "ru" | "en"
  searchQuery: string
  selectedCategory: string
  sortBy: string
}

export default function BlogGrid({ language, searchQuery, selectedCategory, sortBy }: BlogGridProps) {
  const filtered = useMemo(() => {
    let filtered = blogArticles

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter((article) => {
        const title = language === "uz" ? article.titleUz : language === "ru" ? article.titleRu : article.titleEn
        const description =
          language === "uz" ? article.descriptionUz : language === "ru" ? article.descriptionRu : article.descriptionEn
        return title.toLowerCase().includes(query) || description.toLowerCase().includes(query)
      })
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((article) => article.category === selectedCategory)
    }

    // Sort
    if (sortBy === "newest") {
      filtered = filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    } else if (sortBy === "popular") {
      filtered = filtered.sort((a, b) => b.likes - a.likes)
    } else if (sortBy === "mostRead") {
      filtered = filtered.sort((a, b) => b.views - a.views)
    }

    return filtered
  }, [searchQuery, selectedCategory, sortBy, language])

  const getTitle = (article: (typeof blogArticles)[0]) => {
    if (language === "uz") return article.titleUz
    if (language === "ru") return article.titleRu
    return article.titleEn
  }

  const getDescription = (article: (typeof blogArticles)[0]) => {
    if (language === "uz") return article.descriptionUz
    if (language === "ru") return article.descriptionRu
    return article.descriptionEn
  }

  if (filtered.length === 0) {
    return (
      <div className="text-center py-16 fade-in">
        <p className="text-muted-foreground text-lg">
          {language === "uz" && "Maqola topilmadi"}
          {language === "ru" && "Статьи не найдены"}
          {language === "en" && "No articles found"}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in">
      {filtered.map((article) => (
        <Link key={article.id} href={`/blog/${article.id}`}>
          <article className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-smooth group h-full flex flex-col cursor-pointer">
            {/* Image */}
            <div className="h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 relative">
              <img
                src={article.image || "/placeholder.svg"}
                alt={getTitle(article)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              {article.featured && (
                <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  {language === "uz" && "Tanlangan"}
                  {language === "ru" && "Рекомендуется"}
                  {language === "en" && "Featured"}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                {getTitle(article)}
              </h3>

              <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">{getDescription(article)}</p>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4 pb-4 border-b border-border">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{article.readTime} min</span>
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

              {/* Author and CTA */}
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">{article.author}</p>
                <button className="text-primary hover:text-secondary transition-smooth group/btn flex items-center gap-2">
                  <span className="text-xs font-semibold">
                    {language === "uz" && "O'qish"}
                    {language === "ru" && "Читать"}
                    {language === "en" && "Read"}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  )
}
