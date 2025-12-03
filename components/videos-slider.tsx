"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"

interface Video {
  id: string
  title: {
    uz: string
    ru: string
    en: string
  }
  speaker: string
  description: {
    uz: string
    ru: string
    en: string
  }
  duration: string
  thumbnail: string
  videoUrl: string
  views: number
  rating: number
}

interface VideosSliderProps {
  videos: Video[]
  language: "uz" | "ru" | "en"
}

export default function VideosSlider({ videos, language }: VideosSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 3

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(videos.length / itemsPerView))
  }

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + Math.ceil(videos.length / itemsPerView)) % Math.ceil(videos.length / itemsPerView),
    )
  }

  const visibleVideos = videos.slice(currentIndex * itemsPerView, (currentIndex + 1) * itemsPerView)

  return (
    <div className="relative">
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleVideos.map((video) => (
          <div key={video.id} className="group cursor-pointer">
            {/* Thumbnail */}
            <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl overflow-hidden mb-4">
              <img
                src={video.thumbnail || `/placeholder.svg?height=192&width=384&query=video thumbnail`}
                alt={video.title[language]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />

              {/* Play Button */}
              <button className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 text-primary-foreground ml-1" />
                </div>
              </button>

              {/* Duration */}
              <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-semibold">
                {video.duration}
              </div>
            </div>

            {/* Info */}
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
              {video.title[language]}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">{video.speaker}</p>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>⭐ {video.rating}</span>
              <span>
                {video.views.toLocaleString()}{" "}
                {language === "uz" ? "ko'rish" : language === "ru" ? "просмотры" : "views"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      {Math.ceil(videos.length / itemsPerView) > 1 && (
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
        {Array.from({ length: Math.ceil(videos.length / itemsPerView) }).map((_, idx) => (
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
