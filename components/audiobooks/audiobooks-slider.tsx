"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

interface AudioBook {
  id: string
  title: {
    uz: string
    ru: string
    en: string
  }
  author: string | {
    uz: string
    ru: string
    en: string
  }
  duration: string
  rating: number
  listens: number
  cover: string
}

interface AudiobooksSliderProps {
  audiobooks: AudioBook[]
  language: "uz" | "ru" | "en"
  onPlay?: (id: string) => void
}

export default function AudiobooksSlider({ audiobooks, language, onPlay }: AudiobooksSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [playingId, setPlayingId] = useState<string | null>(null)
  const itemsPerView = 3

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(audiobooks.length / itemsPerView))
  }

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + Math.ceil(audiobooks.length / itemsPerView)) % Math.ceil(audiobooks.length / itemsPerView),
    )
  }

  const visibleAudiobooks = audiobooks.slice(currentIndex * itemsPerView, (currentIndex + 1) * itemsPerView)

  return (
    <div className="relative">
      {/* Slider Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleAudiobooks.map((audiobook) => (
          <div key={audiobook.id} className="group">
            <div className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-border">
              {/* Cover */}
              <div className="relative h-48 bg-gradient-to-br from-primary/30 to-secondary/30 overflow-hidden group-hover:scale-105 transition-transform">
                <img
                  src={audiobook.cover || `/placeholder.svg?height=192&width=256&query=audiobook cover`}
                  alt={audiobook.title[language]}
                  className="w-full h-full object-cover"
                />
                {/* Play Button Overlay */}
                <button
                  onClick={() => {
                    setPlayingId(playingId === audiobook.id ? null : audiobook.id)
                    onPlay?.(audiobook.id)
                  }}
                  className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all"
                >
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {playingId === audiobook.id ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                  </div>
                </button>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                  {audiobook.title[language]}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {typeof audiobook.author === "object" ? audiobook.author[language] : audiobook.author}
                </p>
                <div className="flex justify-between text-sm text-muted-foreground mb-3">
                  <span>{audiobook.duration}</span>
                  <span>⭐ {audiobook.rating}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {audiobook.listens.toLocaleString()}{" "}
                  {language === "uz" ? "tinglangan" : language === "ru" ? "прослушиваний" : "listens"}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {Math.ceil(audiobooks.length / itemsPerView) > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-8 md:-translate-x-12 lg:-translate-x-16 w-8 h-8 sm:w-10 sm:h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:shadow-lg transition-all z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100"
            aria-label="Previous"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-8 md:translate-x-12 lg:translate-x-16 w-8 h-8 sm:w-10 sm:h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:shadow-lg transition-all z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100"
            aria-label="Next"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </>
      )}

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: Math.ceil(audiobooks.length / itemsPerView) }).map((_, idx) => (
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
