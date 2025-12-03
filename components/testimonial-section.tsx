"use client"

import { Star } from "lucide-react"

interface TestimonialSectionProps {
  language: "uz" | "ru" | "en"
}

const translations = {
  uz: {
    title: "Oilalarning Fikri",
    subtitle: "Baxtli juftliklarning hikoyalari",
  },
  ru: {
    title: "Отзывы семей",
    subtitle: "Истории счастливых пар",
  },
  en: {
    title: "Family Testimonials",
    subtitle: "Stories from happy couples",
  },
}

const testimonials = [
  {
    name: "Fatima & Ahmad",
    text: "Bu platforma bizga oila qurishda juda ko'p yordam berdi. Maslahatlar va kitoblar haqiqatdan foydalash mumkin.",
    avatar: "/happy-couple-avatar.jpg",
  },
  {
    name: "Mariya & Omar",
    text: "Psychologiya maslahatlar va video kontenti haqiqatan foydali. Biz bu sayt tushunish uchun minnatdor.",
    avatar: "/loving-couple.png",
  },
  {
    name: "Zainab & Hassan",
    text: "Yangi nikohda bo'lgan bo'lsak ham, bu kontent bizga ishonchni mustahkamlashga yordam berdi.",
    avatar: "/family-happy-moment.jpg",
  },
]

export default function TestimonialSection({ language }: TestimonialSectionProps) {
  const t = translations[language]

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16 fade-in">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{t.title}</h2>
        <p className="text-muted-foreground text-lg">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 fade-in">
        {testimonials.map((testimonial, idx) => (
          <div
            key={idx}
            className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-smooth group"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-foreground mb-6 leading-relaxed group-hover:text-primary/90 transition-colors">
              "{testimonial.text}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <img
                src={testimonial.avatar || "/placeholder.svg"}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
