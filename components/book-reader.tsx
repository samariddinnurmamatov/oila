"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Volume2, VolumeX, BookOpen } from "lucide-react"

interface BookPage {
  number: number
  content: {
    uz: string
    ru: string
    en: string
  }
}

interface BookReaderProps {
  pages: BookPage[]
  title: string
  author: string
  language: "uz" | "ru" | "en"
}

export default function BookReader({ pages, title, author, language }: BookReaderProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  const currentContent = pages[currentPage]?.content[language] || ""

  // Text to Speech function
  const speak = async () => {
    if ("speechSynthesis" in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel()
        setIsSpeaking(false)
        return
      }

      // Get language code for speech synthesis
      const langCode = language === "uz" ? "en-US" : language === "ru" ? "ru-RU" : "en-US"

      const utterance = new SpeechSynthesisUtterance(currentContent)
      utterance.lang = langCode
      utterance.rate = 0.9
      utterance.pitch = 1

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      window.speechSynthesis.speak(utterance)
    }
  }

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1)
      if (isSpeaking) {
        window.speechSynthesis.cancel()
        setIsSpeaking(false)
      }
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
      if (isSpeaking) {
        window.speechSynthesis.cancel()
        setIsSpeaking(false)
      }
    }
  }

  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-lg border border-border">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">{title}</h2>
        <p className="text-sm opacity-90">{author}</p>
      </div>

      {/* Book Content */}
      <div className="p-8 md:p-12 min-h-96 bg-gradient-to-br from-background to-muted/30">
        <div className="max-w-2xl mx-auto">
          {/* Page Number */}
          <div className="text-center text-muted-foreground text-sm mb-6">
            {language === "uz"
              ? `Sahifa ${currentPage + 1} / ${pages.length}`
              : language === "ru"
                ? `Страница ${currentPage + 1} / ${pages.length}`
                : `Page ${currentPage + 1} / ${pages.length}`}
          </div>

          {/* Content */}
          <div className="text-lg leading-relaxed text-foreground whitespace-pre-wrap font-serif">{currentContent}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-muted/50 p-6 flex items-center justify-between flex-wrap gap-4">
        {/* Navigation */}
        <div className="flex gap-2">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className="p-2 rounded-lg bg-primary text-primary-foreground hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-lg border border-border">
            <BookOpen className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-semibold">
              {currentPage + 1}/{pages.length}
            </span>
          </div>
          <button
            onClick={nextPage}
            disabled={currentPage === pages.length - 1}
            className="p-2 rounded-lg bg-primary text-primary-foreground hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Audio Controls */}
        <button
          onClick={speak}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            isSpeaking
              ? "bg-secondary text-secondary-foreground shadow-lg"
              : "bg-primary text-primary-foreground hover:shadow-lg"
          }`}
        >
          {isSpeaking ? (
            <>
              <VolumeX className="w-4 h-4" />
              {language === "uz" ? "To'xta" : language === "ru" ? "Стоп" : "Stop"}
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" />
              {language === "uz" ? "O'qib ber" : language === "ru" ? "Читать" : "Read Aloud"}
            </>
          )}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-muted">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all"
          style={{ width: `${((currentPage + 1) / pages.length) * 100}%` }}
        />
      </div>
    </div>
  )
}
