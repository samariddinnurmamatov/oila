"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AudiobooksSlider from "@/components/audiobooks/audiobooks-slider"
import { audioBooksData } from "@/data/audiobooks-full-data"
import { Play } from "lucide-react"

const translations = {
  uz: {
    title: "Ovozli Kitoblar",
    subtitle: "Professional narrator bilan 100+ soat audio kontent",
    featured: "Eng ko'p tinglangan",
    allAudiobooks: "Barcha audio kitoblar",
    description: "Yo'lda, uyda, ishlashda tinglang. Halol nikoh, baxtli oila va munosabatlar haqida audio kitoblar.",
  },
  ru: {
    title: "Аудиокниги",
    subtitle: "100+ часов аудиоконтента с профессиональным нарратором",
    featured: "Наиболее прослушиваемые",
    allAudiobooks: "Все аудиокниги",
    description: "Слушайте в дороге, дома и на работе. Аудиокниги о справедливом браке, счастливой семье и отношениях.",
  },
  en: {
    title: "Audiobooks",
    subtitle: "100+ hours of audio content with professional narrator",
    featured: "Most listened",
    allAudiobooks: "All audiobooks",
    description:
      "Listen while traveling, at home, or at work. Audiobooks about ethical marriage, happy family and relationships.",
  },
}

export default function AudiobooksPage() {
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)
  const t = translations[language]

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
                <p className="text-foreground/80">{t.description}</p>
              </div>
            </div>
          </section>

          {/* Featured Audiobooks */}
          <section className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold mb-12">{t.featured}</h2>
              <AudiobooksSlider audiobooks={audioBooksData as any} language={language} />
            </div>
          </section>

          {/* All Audiobooks */}
          <section className="py-16 md:py-24 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold mb-12">{t.allAudiobooks}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {audioBooksData.map((audiobook) => (
                  <div
                    key={audiobook.id}
                    className="group bg-card rounded-xl overflow-hidden hover:shadow-lg transition-all border border-border"
                  >
                    <div className="relative h-56 bg-gradient-to-br from-primary/30 to-secondary/30 overflow-hidden group-hover:scale-105 transition-transform">
                      <img
                        src={audiobook.cover || "/placeholder.svg"}
                        alt={audiobook.title[language]}
                        className="w-full h-full object-cover"
                      />
                      <button className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all">
                        <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-6 h-6 ml-1" />
                        </div>
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                        {audiobook.title[language]}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">{audiobook.narrator}</p>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{audiobook.duration}</span>
                        <span>⭐ {audiobook.rating}</span>
                      </div>
                    </div>
                  </div>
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
