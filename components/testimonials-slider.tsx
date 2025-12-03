"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

interface Testimonial {
  id: string
  name: {
    uz: string
    ru: string
    en: string
  }
  text: {
    uz: string
    ru: string
    en: string
  }
  rating: number
  location: {
    uz: string
    ru: string
    en: string
  }
  avatar: string
}

interface TestimonialsSliderProps {
  testimonials: Testimonial[]
  language: "uz" | "ru" | "en"
}

export default function TestimonialsSlider({ testimonials, language }: TestimonialsSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 3

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / itemsPerView))
  }

  const prev = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + Math.ceil(testimonials.length / itemsPerView)) % Math.ceil(testimonials.length / itemsPerView),
    )
  }

  const visibleTestimonials = testimonials.slice(currentIndex * itemsPerView, (currentIndex + 1) * itemsPerView)

  return (
    <div className="relative">
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleTestimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all"
          >
            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {Array(Math.floor(Math.max(0, Math.min(5, testimonial.rating || 0))))
                .fill(0)
                .map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              {Array(Math.floor(Math.max(0, Math.min(5, 5 - (testimonial.rating || 0)))))
                .fill(0)
                .map((_, i) => (
                  <Star key={`empty-${i}`} className="w-4 h-4 text-muted" />
                ))}
            </div>

            {/* Quote */}
            <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.text[language]}"</p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <img
                src={testimonial.avatar || `/placeholder.svg?height=40&width=40&query=avatar`}
                alt={testimonial.name[language]}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-foreground text-sm">{testimonial.name[language]}</p>
                <p className="text-muted-foreground text-xs">{testimonial.location[language]}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      {Math.ceil(testimonials.length / itemsPerView) > 1 && (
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
        {Array.from({ length: Math.ceil(testimonials.length / itemsPerView) }).map((_, idx) => (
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
