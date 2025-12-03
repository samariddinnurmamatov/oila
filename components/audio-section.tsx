"use client"

import { Play, Pause } from "lucide-react"
import { useState } from "react"

interface AudioSectionProps {
  language: "uz" | "ru" | "en"
}

const translations = {
  uz: {
    title: "Ovozli Kitoblar",
    subtitle: "Yo'lda, uyda, ishlashda tinglang",
    duration: "Davomiyligi",
    episode: "Epizod",
  },
  ru: {
    title: "Аудиокниги",
    subtitle: "Слушайте в дороге, дома, на работе",
    duration: "Продолжительность",
    episode: "Эпизод",
  },
  en: {
    title: "Audiobooks",
    subtitle: "Listen on the go, at home, at work",
    duration: "Duration",
    episode: "Episode",
  },
}

const audioBooks = [
  { title: "Halol Nikohning 7 Qoidasi", duration: "12:45", episodes: 7 },
  { title: "Munosabatlarda Muvaffaqiyat", duration: "15:30", episodes: 5 },
  { title: "Oila Psixologiyasi", duration: "18:20", episodes: 8 },
]

export default function AudioSection({ language }: AudioSectionProps) {
  const t = translations[language]
  const [playing, setPlaying] = useState<number | null>(null)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16 fade-in">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{t.title}</h2>
        <p className="text-muted-foreground text-lg">{t.subtitle}</p>
      </div>

      <div className="space-y-4 fade-in">
        {audioBooks.map((audio, idx) => (
          <div
            key={idx}
            className="bg-card border border-border rounded-xl p-6 flex items-center gap-6 hover:shadow-lg transition-smooth group"
          >
            {/* Play Button */}
            <button
              onClick={() => setPlaying(playing === idx ? null : idx)}
              className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white hover:shadow-lg transition-smooth flex-shrink-0 group-hover:scale-110 transition-transform"
            >
              {playing === idx ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>

            {/* Audio Info */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {audio.title}
              </h3>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span>
                  {t.duration}: {audio.duration}
                </span>
                <span>
                  {audio.episodes} {t.episode}
                </span>
              </div>
              {playing === idx && (
                <div className="mt-3 flex gap-1">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-primary rounded-full animate-pulse"
                      style={{ animationDelay: `${i * 0.1}s`, height: `${4 + i * 2}px` }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="hidden md:flex items-center gap-3 flex-1">
              <div className="h-1 flex-1 bg-muted rounded-full">
                <div className="h-full w-1/3 bg-primary rounded-full"></div>
              </div>
              <span className="text-xs text-muted-foreground">3:45 / {audio.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
