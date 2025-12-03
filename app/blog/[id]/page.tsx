"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { blogArticles } from "@/components/blog/blog-data"
import { Heart, Share2, Clock, Eye } from "lucide-react"

export default function BlogArticlePage() {
  const params = useParams()
  const articleId = params.id as string
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)
  const [liked, setLiked] = useState(false)

  const article = blogArticles.find((a) => a.id === articleId)

  if (!article) {
    return (
      <div className={isDark ? "dark" : ""}>
        <div className="bg-background text-foreground min-h-screen flex flex-col">
          <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
          <main className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground text-lg">
              {language === "uz" && "Maqola topilmadi"}
              {language === "ru" && "Статья не найдена"}
              {language === "en" && "Article not found"}
            </p>
          </main>
          <Footer language={language} />
        </div>
      </div>
    )
  }

  const getTitle = () => {
    if (language === "uz") return article.titleUz
    if (language === "ru") return article.titleRu
    return article.titleEn
  }

  const getContent = () => {
    if (language === "uz") return article.contentUz
    if (language === "ru") return article.contentRu
    return article.contentEn
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />

        <main className="flex-1">
          {/* Featured Image */}
          <div className="h-96 bg-gradient-to-br from-primary/30 to-secondary/30 relative overflow-hidden">
            <img src={article.image || "/placeholder.svg"} alt={getTitle()} className="w-full h-full object-cover" />
          </div>

          {/* Article Content */}
          <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-8 fade-in">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">{getTitle()}</h1>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-6 text-muted-foreground mb-8 pb-8 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-semibold text-primary">{article.author.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{article.author}</p>
                    <p className="text-xs">{article.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>
                    {article.readTime} {language === "uz" ? "daqiqa" : language === "ru" ? "минут" : "minutes"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  <span>
                    {article.views} {language === "uz" ? "ko'rildi" : language === "ru" ? "просмотров" : "views"}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-12">
                <button
                  onClick={() => setLiked(!liked)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-smooth ${
                    liked
                      ? "bg-secondary/20 text-secondary"
                      : "bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
                  <span>{liked ? article.likes + 1 : article.likes}</span>
                </button>

                <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary transition-smooth">
                  <Share2 className="w-5 h-5" />
                  <span>{language === "uz" ? "Ulashish" : language === "ru" ? "Поделиться" : "Share"}</span>
                </button>
              </div>
            </div>

            {/* Article Text */}
            <div className="prose prose-invert max-w-none fade-in">
              {getContent()
                .split("\n\n")
                .map((paragraph, idx) => (
                  <p key={idx} className="mb-6 leading-relaxed whitespace-pre-wrap">
                    {paragraph}
                  </p>
                ))}
            </div>
          </article>
        </main>

        <Footer language={language} />
      </div>
    </div>
  )
}
