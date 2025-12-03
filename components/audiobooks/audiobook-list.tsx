"use client"

import { Play, Pause, Star, Headphones } from "lucide-react"
import { audiobooks } from "./audiobook-data"

interface AudiobookListProps {
  language: "uz" | "ru" | "en"
  onPlay: (audioId: string) => void
  currentAudio: string | null
}

const translations = {
  uz: {
    episodes: "Epizod",
    plays: "Tinglandi",
    featured: "Tanlangan",
    play: "Tinglash",
    stop: "To'xtatish",
    narrator: "Rejissor",
    rating: "Reyting",
  },
  ru: {
    episodes: "Эпизоды",
    plays: "Прослушиваний",
    featured: "Рекомендуется",
    play: "Слушать",
    stop: "Остановить",
    narrator: "Рассказчик",
    rating: "Рейтинг",
  },
  en: {
    episodes: "Episodes",
    plays: "Plays",
    featured: "Featured",
    play: "Listen",
    stop: "Stop",
    narrator: "Narrator",
    rating: "Rating",
  },
}

export default function AudiobookList({ language, onPlay, currentAudio }: AudiobookListProps) {
  const t = translations[language]

  const getTitle = (book: (typeof audiobooks)[0]) => {
    if (language === "uz") return book.titleUz
    if (language === "ru") return book.titleRu
    return book.titleEn
  }

  const getDescription = (book: (typeof audiobooks)[0]) => {
    if (language === "uz") return book.descriptionUz
    if (language === "ru") return book.descriptionRu
    return book.descriptionEn
  }

  return (
    <div className="space-y-4 fade-in">
      {/* Featured Section */}
      <div>
        <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
          {language === "uz" && "Tanlangan"}
          {language === "ru" && "Рекомендуется"}
          {language === "en" && "Featured"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {audiobooks
            .filter((b) => b.featured)
            .map((book) => (
              <div
                key={book.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-smooth group cursor-pointer"
              >
                {/* Cover */}
                <div className="relative h-40 bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={getTitle(book)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <button
                    onClick={() => onPlay(book.id)}
                    className={`absolute inset-0 flex items-center justify-center ${
                      currentAudio === book.id ? "bg-black/50" : "bg-black/0 group-hover:bg-black/30"
                    } transition-all`}
                  >
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      {currentAudio === book.id ? (
                        <Pause className="w-6 h-6 text-primary-foreground" />
                      ) : (
                        <Play className="w-6 h-6 text-primary-foreground ml-1" />
                      )}
                    </div>
                  </button>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                    {getTitle(book)}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3">{book.author}</p>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <span>
                      {book.episodes} {t.episodes}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-secondary text-secondary" />
                      <span>{book.rating}</span>
                    </div>
                  </div>

                  {/* Play Button */}
                  <button
                    onClick={() => onPlay(book.id)}
                    className={`w-full py-2 rounded-lg font-semibold transition-smooth text-sm ${
                      currentAudio === book.id
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-primary text-primary-foreground hover:shadow-lg"
                    }`}
                  >
                    {currentAudio === book.id ? t.stop : t.play}
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* All Audiobooks - List View */}
      <div>
        <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
          {language === "uz" && "Barcha Audiokitoblar"}
          {language === "ru" && "Все аудиокниги"}
          {language === "en" && "All Audiobooks"}
        </h2>
        <div className="space-y-4">
          {audiobooks.map((book) => (
            <button
              key={book.id}
              onClick={() => onPlay(book.id)}
              className="w-full bg-card border border-border rounded-xl p-4 hover:shadow-lg transition-smooth group text-left"
            >
              <div className="flex items-start gap-4">
                {/* Thumbnail */}
                <div className="w-16 h-16 rounded-lg flex-shrink-0 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={getTitle(book)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all">
                    {currentAudio === book.id ? (
                      <Pause className="w-5 h-5 text-white opacity-0 group-hover:opacity-100" />
                    ) : (
                      <Play className="w-5 h-5 text-white opacity-0 group-hover:opacity-100" />
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {getTitle(book)}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{getDescription(book)}</p>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Headphones className="w-3 h-3" />
                      <span>{book.duration}</span>
                    </div>
                    <span>{book.episodes} episodes</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-secondary text-secondary" />
                      <span>{book.rating}</span>
                    </div>
                    <span>
                      {book.plays} {t.plays}
                    </span>
                  </div>
                </div>

                {/* Play Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onPlay(book.id)
                  }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth ${
                    currentAudio === book.id
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-primary text-primary-foreground hover:shadow-lg"
                  }`}
                >
                  {currentAudio === book.id ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
