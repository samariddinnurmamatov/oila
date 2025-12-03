"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, SkipBack, SkipForward, Volume2, X, Download } from "lucide-react"
import { audiobooks } from "./audiobook-data"

interface AudioPlayerProps {
  audioId: string
  language: "uz" | "ru" | "en"
  onClose: () => void
}

const translations = {
  uz: {
    playing: "Ijro etyapti",
    paused: "To'xtatilgan",
    currentTime: "Joriy vaqt",
    duration: "Umumiy vaqt",
    volume: "Ovoz",
    download: "Yuklab olish",
  },
  ru: {
    playing: "Воспроизведение",
    paused: "Пауза",
    currentTime: "Текущее время",
    duration: "Общее время",
    volume: "Громкость",
    download: "Скачать",
  },
  en: {
    playing: "Playing",
    paused: "Paused",
    currentTime: "Current time",
    duration: "Total time",
    volume: "Volume",
    download: "Download",
  },
}

export default function AudioPlayer({ audioId, language, onClose }: AudioPlayerProps) {
  const audio = audiobooks.find((a) => a.id === audioId)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)

  const t = translations[language]

  const getTitle = () => {
    if (language === "uz") return audio?.titleUz
    if (language === "ru") return audio?.titleRu
    return audio?.titleEn
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", updateDuration)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("loadedmetadata", updateDuration)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const formatTime = (time: number) => {
    if (!isFinite(time)) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number.parseFloat(e.target.value)
    setCurrentTime(newTime)
    if (audioRef.current) {
      audioRef.current.currentTime = newTime
    }
  }

  if (!audio) return null

  return (
    <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-6 shadow-lg fade-in">
      <audio ref={audioRef} src={audio.audioUrl} />

      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        {/* Book Cover */}
        <div className="hidden md:flex w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
          <img src={audio.image || "/placeholder.svg"} alt={getTitle()} className="w-full h-full object-cover" />
        </div>

        {/* Main Controls */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3 className="font-semibold text-foreground mb-2 truncate">{getTitle()}</h3>
          <p className="text-sm text-muted-foreground mb-4 truncate">{audio.author}</p>

          {/* Progress Bar */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-muted-foreground">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={handleProgressChange}
              className="flex-1 h-1.5 bg-muted rounded-lg cursor-pointer appearance-none accent-primary"
            />
            <span className="text-xs text-muted-foreground">{formatTime(duration)}</span>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:shadow-lg transition-smooth hover:scale-110"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>

            <button className="w-10 h-10 bg-muted rounded-full flex items-center justify-center hover:bg-primary/20 transition-smooth">
              <SkipBack className="w-4 h-4" />
            </button>

            <button className="w-10 h-10 bg-muted rounded-full flex items-center justify-center hover:bg-primary/20 transition-smooth">
              <SkipForward className="w-4 h-4" />
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-2 ml-auto">
              <Volume2 className="w-4 h-4 text-muted-foreground" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => {
                  const vol = Number.parseFloat(e.target.value)
                  setVolume(vol)
                  if (audioRef.current) audioRef.current.volume = vol
                }}
                className="w-20 h-1.5 bg-muted rounded-lg cursor-pointer appearance-none accent-primary"
              />
            </div>

            {/* Action Buttons */}
            <button className="p-2 hover:bg-muted rounded-lg transition-smooth" title={t.download}>
              <Download className="w-5 h-5" />
            </button>

            <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-smooth" title="Close">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
