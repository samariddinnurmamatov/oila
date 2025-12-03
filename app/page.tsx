"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import FeaturedBooks from "@/components/featured-books"
import CategoryGrid from "@/components/category-grid"
import AudioSection from "@/components/audio-section"
import NewsletterSection from "@/components/newsletter-section"
import Footer from "@/components/footer"
import TestimonialsSlider from "@/components/testimonials-slider"
import VideosSlider from "@/components/videos-slider"
import DailyTips from "@/components/daily-tips"
import { testimonialsData } from "@/data/testimonials-data"
import { videoAdvicesData } from "@/data/video-data"

export default function Home() {
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Load language from localStorage
    const savedLanguage = localStorage.getItem("language") as "uz" | "ru" | "en" | null
    if (savedLanguage && ["uz", "ru", "en"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
      document.documentElement.lang = savedLanguage
    }
  }, [])

  const translations = {
    uz: { testimonials: "Oilalarning Fikri", videos: "Video Maslahatlar" },
    ru: { testimonials: "Отзывы семей", videos: "Видеосоветы" },
    en: { testimonials: "Family Testimonials", videos: "Video Tips" },
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-background text-foreground min-h-screen">
        <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
        <main>
          <HeroSection language={language} />
          <CategoryGrid language={language} />
          <FeaturedBooks language={language} />
          <AudioSection language={language} />

          <section className="bg-gradient-to-br from-secondary/5 to-accent/5 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-center">
                {translations[language].videos}
              </h2>
              <p className="text-muted-foreground text-lg text-center mb-12">
                {language === "uz"
                  ? "Psixologlar va mutaxassislardan qabul qiling"
                  : language === "ru"
                    ? "От психологов и специалистов"
                    : "From psychologists and experts"}
              </p>
              <VideosSlider videos={videoAdvicesData as any} language={language} />
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-center">
              {translations[language].testimonials}
            </h2>
            <p className="text-muted-foreground text-lg text-center mb-12">
              {language === "uz"
                ? "Baxtli juftliklarning hikoyalari"
                : language === "ru"
                  ? "Истории счастливых пар"
                  : "Stories from happy couples"}
            </p>
            <TestimonialsSlider testimonials={testimonialsData as any} language={language} />
          </section>

          {/* Daily Tips */}
          <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
            <DailyTips language={language} />
          </section>

          {/* Privacy Notice */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-card border border-border rounded-xl p-6 md:p-8 text-center">
              <p className="text-foreground/80 text-sm md:text-base">
                {language === "uz"
                  ? "🔒 Sizning ma'lumotlaringiz hammasi sir saqlanaladi"
                  : language === "ru"
                    ? "🔒 Все ваши данные хранятся в секрете"
                    : "🔒 All your information is kept confidential"}
              </p>
            </div>
          </section>

          <NewsletterSection language={language} />
        </main>
        <Footer language={language} />
      </div>
    </div>
  )
}
