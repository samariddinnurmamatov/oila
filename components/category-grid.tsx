"use client"

import { BookOpen, Users, Heart, Lightbulb, Video, Sparkles, Shield } from "lucide-react"

interface CategoryGridProps {
  language: "uz" | "ru" | "en"
}

const translations = {
  uz: {
    happyLife: "Baxtli bo'lish",
    aboutFamily: "Oila haqida",
    halalMarriage: "Halol juftlik",
    seekingPartner: "Bir biriga halol juftlik istaganlar",
    manSelection: "Er tanlash",
    womanSelection: "Qiz tanlash",
    books: "Kitoblar",
    videos: "Videolar",
    happyLifeDesc: "Baxtli hayot uchun maslahatlar va qo'llanmalar",
    aboutFamilyDesc: "Oila haqida barcha ma'lumotlar va maslahatlar",
    halalMarriageDesc: "Halol nikoh va munosabatlar haqida",
    seekingPartnerDesc: "Halol juftlik topishda yordam va maslahatlar",
    manDesc: "Er tanlashda nimalarga e'tibor berish kerak",
    womanDesc: "Qiz tanlashning muhim mezonlari",
    booksDesc: "Qo'llanmalar va maqolalar",
    videosDesc: "Intervyular va hikoyalar",
  },
  ru: {
    happyLife: "Быть счастливым",
    aboutFamily: "О семье",
    halalMarriage: "Справедливый брак",
    seekingPartner: "Ищущие справедливый брак",
    manSelection: "Выбор мужчины",
    womanSelection: "Выбор женщины",
    books: "Книги",
    videos: "Видео",
    happyLifeDesc: "Советы и руководства для счастливой жизни",
    aboutFamilyDesc: "Вся информация и советы о семье",
    halalMarriageDesc: "О справедливом браке и отношениях",
    seekingPartnerDesc: "Помощь и советы в поиске справедливого брака",
    manDesc: "На что обратить внимание при выборе мужа",
    womanDesc: "Важные критерии выбора жены",
    booksDesc: "Руководства и статьи",
    videosDesc: "Интервью и истории",
  },
  en: {
    happyLife: "Being Happy",
    aboutFamily: "About Family",
    halalMarriage: "Ethical Marriage",
    seekingPartner: "Seeking Ethical Marriage",
    manSelection: "Choosing a Partner",
    womanSelection: "Finding the Right One",
    books: "Books",
    videos: "Videos",
    happyLifeDesc: "Tips and guides for a happy life",
    aboutFamilyDesc: "All information and advice about family",
    halalMarriageDesc: "About ethical marriage and relationships",
    seekingPartnerDesc: "Help and advice in finding ethical marriage",
    manDesc: "Key qualities to look for",
    womanDesc: "Important criteria for partnership",
    booksDesc: "Guides and articles",
    videosDesc: "Interviews and stories",
  },
}

const categories = [
  {
    key: "happyLife",
    icon: Sparkles,
    color: "bg-yellow-100 dark:bg-yellow-900",
    iconColor: "text-yellow-600 dark:text-yellow-300",
  },
  {
    key: "aboutFamily",
    icon: Users,
    color: "bg-primary/20",
    iconColor: "text-primary",
  },
  {
    key: "halalMarriage",
    icon: Heart,
    color: "bg-pink-100 dark:bg-pink-900",
    iconColor: "text-pink-600 dark:text-pink-300",
  },
  {
    key: "seekingPartner",
    icon: Shield,
    color: "bg-green-100 dark:bg-green-900",
    iconColor: "text-green-600 dark:text-green-300",
  },
  {
    key: "manSelection",
    icon: Users,
    color: "bg-blue-100 dark:bg-blue-900",
    iconColor: "text-blue-600 dark:text-blue-300",
  },
  {
    key: "womanSelection",
    icon: Heart,
    color: "bg-purple-100 dark:bg-purple-900",
    iconColor: "text-purple-600 dark:text-purple-300",
  },
  { key: "books", icon: BookOpen, color: "bg-accent/20", iconColor: "text-accent" },
  {
    key: "videos",
    icon: Video,
    color: "bg-red-100 dark:bg-red-900",
    iconColor: "text-red-600 dark:text-red-300",
  },
]

export default function CategoryGrid({ language }: CategoryGridProps) {
  const t = translations[language]

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16 fade-in">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
          {language === "uz"
            ? "Asosiy Bo'limlar"
            : language === "ru"
              ? "Основные Разделы"
              : "Main Sections"}
        </h2>
        <p className="text-muted-foreground text-lg">
          {language === "uz"
            ? "Foydali kontent va maslahatlarni tanlang"
            : language === "ru"
              ? "Выберите полезный контент и советы"
              : "Choose useful content and advice"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in">
        {categories.map(({ key, icon: Icon, color, iconColor }) => {
          const cat = key as keyof typeof t
          return (
            <button
              key={key}
              className={`${color} rounded-xl p-8 text-left hover:shadow-lg transition-smooth group cursor-pointer border border-border`}
            >
              <Icon className={`${iconColor} w-12 h-12 mb-4 group-hover:scale-110 transition-transform`} />
              <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {t[cat]}
              </h3>
              <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {t[`${cat}Desc` as keyof typeof t]}
              </p>
            </button>
          )
        })}
      </div>
    </section>
  )
}
