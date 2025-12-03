"use client"

import { useState, useEffect } from "react"
import { Lightbulb, ChevronLeft, ChevronRight, Calendar } from "lucide-react"

interface DailyTip {
  id: number
  date: string
  tip: {
    uz: string
    ru: string
    en: string
  }
  category: {
    uz: string
    ru: string
    en: string
  }
}

interface DailyTipsProps {
  language: "uz" | "ru" | "en"
}

const dailyTips: DailyTip[] = [
  {
    id: 1,
    date: "2025-01-01",
    tip: {
      uz: "Har kuni oila a'zolaringizga kamida 10 daqiqa vaqt ajrating. Bu sizning munosabatlaringizni mustahkamlaydi.",
      ru: "Ежедневно уделяйте хотя бы 10 минут членам вашей семьи. Это укрепит ваши отношения.",
      en: "Spend at least 10 minutes daily with your family members. This will strengthen your relationships.",
    },
    category: {
      uz: "Oila",
      ru: "Семья",
      en: "Family",
    },
  },
  {
    id: 2,
    date: "2025-01-02",
    tip: {
      uz: "Er-xotin o'rtasida ochiq muloqot muhimdir. Har kuni bir-biringiz bilan muhokama qiling.",
      ru: "Открытое общение между мужем и женой важно. Обсуждайте друг с другом каждый день.",
      en: "Open communication between husband and wife is important. Discuss with each other every day.",
    },
    category: {
      uz: "Nikoh",
      ru: "Брак",
      en: "Marriage",
    },
  },
  {
    id: 3,
    date: "2025-01-03",
    tip: {
      uz: "Bolalaringizni tinglash va tushunishga harakat qiling. Ularning fikrlari ham muhim.",
      ru: "Старайтесь слушать и понимать своих детей. Их мнения тоже важны.",
      en: "Try to listen and understand your children. Their opinions matter too.",
    },
    category: {
      uz: "Tarbiya",
      ru: "Воспитание",
      en: "Parenting",
    },
  },
  {
    id: 4,
    date: "2025-01-04",
    tip: {
      uz: "Bir-biringizga minnatdorchilik bildiring. Kichik narsalar ham katta ahamiyatga ega.",
      ru: "Выражайте благодарность друг другу. Маленькие вещи тоже имеют большое значение.",
      en: "Express gratitude to each other. Small things also matter greatly.",
    },
    category: {
      uz: "Munosabatlar",
      ru: "Отношения",
      en: "Relationships",
    },
  },
  {
    id: 5,
    date: "2025-01-05",
    tip: {
      uz: "Oilaviy qadriyatlarni muhokama qiling va ularni birga amalga oshiring.",
      ru: "Обсуждайте семейные ценности и реализуйте их вместе.",
      en: "Discuss family values and implement them together.",
    },
    category: {
      uz: "Oila",
      ru: "Семья",
      en: "Family",
    },
  },
  {
    id: 6,
    date: "2025-01-06",
    tip: {
      uz: "Muammolarni birga hal qiling. Yolg'iz hal qilishga harakat qilmang.",
      ru: "Решайте проблемы вместе. Не пытайтесь решать в одиночку.",
      en: "Solve problems together. Don't try to solve them alone.",
    },
    category: {
      uz: "Nikoh",
      ru: "Брак",
      en: "Marriage",
    },
  },
  {
    id: 7,
    date: "2025-01-07",
    tip: {
      uz: "Bir-biringizni qadrlang va hurmat qiling. Hurmat oilaning asosidir.",
      ru: "Цените и уважайте друг друга. Уважение - основа семьи.",
      en: "Value and respect each other. Respect is the foundation of family.",
    },
    category: {
      uz: "Munosabatlar",
      ru: "Отношения",
      en: "Relationships",
    },
  },
  {
    id: 8,
    date: "2025-01-08",
    tip: {
      uz: "Oilaviy bayramlarni nishonlang va birga vaqt o'tkazing.",
      ru: "Празднуйте семейные праздники и проводите время вместе.",
      en: "Celebrate family holidays and spend time together.",
    },
    category: {
      uz: "Oila",
      ru: "Семья",
      en: "Family",
    },
  },
  {
    id: 9,
    date: "2025-01-09",
    tip: {
      uz: "Bir-biringizga sevgi va mehr ko'rsating. Sevgi oilani birlashtiradi.",
      ru: "Показывайте друг другу любовь и сострадание. Любовь объединяет семью.",
      en: "Show love and compassion to each other. Love unites the family.",
    },
    category: {
      uz: "Munosabatlar",
      ru: "Отношения",
      en: "Relationships",
    },
  },
  {
    id: 10,
    date: "2025-01-10",
    tip: {
      uz: "Sabr va tushunish bilan munosabatda bo'ling. Sabr oilaning bezagidir.",
      ru: "Будьте терпеливы и понимающими в отношениях. Терпение - украшение семьи.",
      en: "Be patient and understanding in relationships. Patience is the ornament of family.",
    },
    category: {
      uz: "Tarbiya",
      ru: "Воспитание",
      en: "Parenting",
    },
  },
]

export default function DailyTips({ language }: DailyTipsProps) {
  const [currentTipIndex, setCurrentTipIndex] = useState(0)

  useEffect(() => {
    // Get today's date
    const today = new Date()
    const todayStr = today.toISOString().split("T")[0]
    
    // Find tip for today or use modulo to cycle through tips
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000)
    const tipIndex = dayOfYear % dailyTips.length
    setCurrentTipIndex(tipIndex)
  }, [])

  const currentTip = dailyTips[currentTipIndex]

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % dailyTips.length)
  }

  const prevTip = () => {
    setCurrentTipIndex((prev) => (prev - 1 + dailyTips.length) % dailyTips.length)
  }

  const translations = {
    uz: {
      title: "Kundalik Maslahatlar",
      subtitle: "Har kuni 1 maslahat",
      category: "Kategoriya",
      prev: "Oldingi",
      next: "Keyingi",
    },
    ru: {
      title: "Ежедневные Советы",
      subtitle: "Один совет каждый день",
      category: "Категория",
      prev: "Предыдущий",
      next: "Следующий",
    },
    en: {
      title: "Daily Tips",
      subtitle: "One tip every day",
      category: "Category",
      prev: "Previous",
      next: "Next",
    },
  }

  const t = translations[language]

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{t.title}</h2>
        <p className="text-muted-foreground text-lg">{t.subtitle}</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-8 md:p-12 border border-border shadow-lg">
          {/* Category Badge */}
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-xs font-semibold">
            {currentTip.category[language]}
          </div>

          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
              <Lightbulb className="w-8 h-8 text-primary" />
            </div>
          </div>

          {/* Tip Text */}
          <p className="text-lg md:text-xl text-foreground text-center mb-8 leading-relaxed">
            "{currentTip.tip[language]}"
          </p>

          {/* Date */}
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
            <Calendar className="w-4 h-4" />
            <span>{new Date(currentTip.date).toLocaleDateString(language === "uz" ? "uz-UZ" : language === "ru" ? "ru-RU" : "en-US")}</span>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevTip}
              className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-all text-sm font-medium"
              aria-label={t.prev}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{t.prev}</span>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {dailyTips.slice(0, 5).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTipIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentTipIndex === idx ? "bg-primary w-6" : "bg-muted hover:bg-muted-foreground"
                  }`}
                  aria-label={`Tip ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTip}
              className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-all text-sm font-medium"
              aria-label={t.next}
            >
              <span className="hidden sm:inline">{t.next}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

