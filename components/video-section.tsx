"use client"

import { Play } from "lucide-react"

interface VideoSectionProps {
  language: "uz" | "ru" | "en"
}

const translations = {
  uz: {
    title: "Video Maslahatlar",
    subtitle: "Psixologlar va mutaxassislardan qabul qiling",
    views: "Ko'rildi",
    duration: "davomiylik",
  },
  ru: {
    title: "Видеосоветы",
    subtitle: "От психологов и специалистов",
    views: "Просмотры",
    duration: "продолжительность",
  },
  en: {
    title: "Video Tips",
    subtitle: "From psychologists and experts",
    views: "Views",
    duration: "Duration",
  },
}

const videos = [
  { title: "Ishonchni Qanday Tiklash Kerak", views: "2.3K", duration: "8:45" },
  { title: "Oila Konflikti va Yechimi", views: "1.8K", duration: "12:20" },
  { title: "Halol Munosabatlar", views: "3.1K", duration: "10:15" },
]

export default function VideoSection({ language }: VideoSectionProps) {
  const t = translations[language]

  return (
    <section className="bg-gradient-to-br from-secondary/5 to-accent/5 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 fade-in">
          {videos.map((video, idx) => (
            <div key={idx} className="group cursor-pointer">
              {/* Video Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-xl overflow-hidden mb-4">
                <img
                  src={`/placeholder.svg?height=192&width=384&query=family video advice thumbnail`}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />

                {/* Play Button */}
                <button className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-primary-foreground ml-1" />
                  </div>
                </button>

                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-semibold">
                  {video.duration}
                </div>
              </div>

              {/* Video Info */}
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                {video.title}
              </h3>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span>
                  {video.views} {t.views}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
