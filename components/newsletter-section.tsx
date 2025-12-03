"use client"

import type React from "react"

import { useState } from "react"
import { Mail } from "lucide-react"

interface NewsletterSectionProps {
  language: "uz" | "ru" | "en"
}

const translations = {
  uz: {
    title: "Kunlik Maslahatlar Oling",
    subtitle: "Har hafta yangi kontent va maslahatlar to'g'ridan-to'g'ri inbox'ingizga yetib beradi",
    placeholder: "Elektron pochtangizni kiriting",
    button: "Obuna bo'lish",
    success: "Obuna amalga oshirildi!",
  },
  ru: {
    title: "Получайте ежедневные советы",
    subtitle: "Новый контент и рекомендации еженедельно поступают вам на почту",
    placeholder: "Введите ваш адрес электронной почты",
    button: "Подписаться",
    success: "Подписка успешна!",
  },
  en: {
    title: "Get Weekly Tips",
    subtitle: "New content and advice delivered to your inbox every week",
    placeholder: "Enter your email",
    button: "Subscribe",
    success: "Subscribed successfully!",
  },
}

export default function NewsletterSection({ language }: NewsletterSectionProps) {
  const t = translations[language]
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center fade-in">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{t.title}</h2>
        <p className="text-muted-foreground text-lg mb-8">{t.subtitle}</p>

        {/* Subscription Form */}
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="email"
              placeholder={t.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-smooth whitespace-nowrap"
          >
            {subscribed ? t.success : t.button}
          </button>
        </form>

        {/* Success Message */}
        {subscribed && <p className="mt-4 text-primary font-medium animate-pulse">{t.success}</p>}
      </div>
    </section>
  )
}
