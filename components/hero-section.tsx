"use client"

import { ArrowRight } from "lucide-react"

interface HeroSectionProps {
  language: "uz" | "ru" | "en"
}

const translations = {
  uz: {
    title: "Baxtli Oila — Muhabbat, Halollik va Vafoning Maskani",
    subtitle: "Halol juftlik, baxtli munosabatlar va oila qurishda maslahatlar. Yoshlarga foydali bo'lgan kontent.",
    cta1: "Boshlash",
    cta2: "Maqolalarni ko'rish",
  },
  ru: {
    title: "Счастливая семья — Место любви, верности и преданности",
    subtitle: "Справедливый брак, счастливые отношения и советы по построению семьи. Полезный контент для молодежи.",
    cta1: "Начать",
    cta2: "Смотреть статьи",
  },
  en: {
    title: "Happy Family — A Place of Love, Trust & Loyalty",
    subtitle: "Ethical marriage, happy relationships & family building advice. Valuable content for young adults.",
    cta1: "Get Started",
    cta2: "View Articles",
  },
}

export default function HeroSection({ language }: HeroSectionProps) {
  const t = translations[language]

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-background to-primary/10 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center fade-in">
        {/* Decorative element */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />

        {/* Content */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 text-pretty">
          {t.title}
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">{t.subtitle}</p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-smooth flex items-center gap-2 group">
            {t.cta1}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-smooth">
            {t.cta2}
          </button>
        </div>

        {/* Illustration placeholder */}
        <div className="mt-16 flex justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center border border-primary/20">
            <img src="/happy-family-together-warm-moment-illustration.jpg" alt="Happy family" className="rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
