"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Heart, Users, BookOpen, Volume2, BarChart3, Shield } from "lucide-react"

const translations = {
  uz: {
    title: "Biz Haqida",
    subtitle: "Baxtiyor Oila - Halol Juftlik va Baxtli Oila Platformasi",
    description:
      "Biz yoshlarga, juftliklarga va oilalarga halol juftlik, baxtli munosabatlar va oila qadriyatlari haqida to'liq ma'lumot berish uchun yaratilgan.",
    mission: {
      title: "Bizning Maqsadimiz",
      text: "Har bir yosh insonga halol, muhtaram va baxtli juftlik va oila hayoti haqida foydalı ma'lumot va maslahatlar berib, jamiyatda oilaviy qadriyatlarini kuchaytirish.",
    },
    vision: {
      title: "Bizning Ko'zlashtirish",
      text: "Dunyoda baxtli, tong-maknun va vafali oilalar ko'paytirib, jamiyatni binafsha qilish.",
    },
    values: [
      {
        icon: Heart,
        title: "Muhabbat",
        description: "Har bir kontent muhabbat va samimiyat bilan yaratilgan",
      },
      {
        icon: Users,
        title: "Jamiyat",
        description: "Biz o'z jamiyatimizga xizmat qilishga sodiqmiz",
      },
      {
        icon: BookOpen,
        title: "Bilim",
        description: "Islomiy va ilmiy asoslar bilan foydalí ma'lumot",
      },
      {
        icon: Volume2,
        title: "Fosh Qilish",
        description: "Barcha kishiga tushunarli tarzda ma'lumot yetkazish",
      },
      {
        icon: BarChart3,
        title: "Etibor",
        description: "Haqiqiy hikoyalar va statistikalar bilan ish qilish",
      },
      {
        icon: Shield,
        title: "Xavfsizlik",
        description: "Foydalanuvchilar maxfiyligi va ma'lumotlari himoyalangan",
      },
    ],
    team: {
      title: "Bizning Jamoamiz",
      description: "Chuqur tajriba va sevgi bilan",
    },
    team_members: [
      {
        name: "Dr Samariddin Nurmamatov",
        role: "Asos Taqdim Etuvchi",
        bio: "20 yildan ortiq tajribaga ega. Oila psixologiyasi bo'yicha PhD.",
        image: "/team/member-1.jpg",
      },
      {
        name: "Nusrat Nur",
        role: "Oila Specialist",
        bio: "Universitetda professor. Oila va baxtli nikoh haqida 50+ kitob yozgan.",
        image: "/team/member-2.jpg",
      },
      {
        name: "Shodmonov Oktyabr",
        role: "Maslahatchi",
        bio: "Islomiy ilmlarni chuqur biladi. Yoshlarga maslaha berish bo'yicha mutaxa",
        image: "/team/member-3.jpg",
      },
    ],
    features: {
      title: "Bizning Xizmatlar",
      items: [
        {
          title: "Kitoblar",
          description: "50+ ta kitob halol nikoh va baxtli oila haqida",
        },
        {
          title: "Audio Kitoblar",
          description: "Professional narrator bilan 100+ soat audio kontent",
        },
        {
          title: "Maqolalar",
          description: "Har hafta yangi maqolalar va maslahatlar",
        },
        {
          title: "Videolar",
          description: "Mashhur specialist va ulama bilan video maslahatlar",
        },
        {
          title: "Testlar",
          description: "Interaktiv testlar va quizlar",
        },
        {
          title: "Forum",
          description: "Oilalar bilan fikr va tajriba o'rtoqlashish",
        },
      ],
    },
    contact: {
      title: "Biz bilan Bog'lanish",
      email: "info@baxtiyor-oila.com",
      phone: "+998 (90) 123-45-67",
      address: "Tashkent, O'zbekiston",
    },
  },
  ru: {
    title: "О нас",
    subtitle: "Баксиёр Аила - Платформа справедливого брака и счастливой семьи",
    description:
      "Мы созданы для предоставления молодым людям, парам и семьям полной информации о справедливом браке, счастливых отношениях и семейных ценностях.",
    mission: {
      title: "Наша Миссия",
      text: "Предоставлять каждому молодому человеку полезную информацию и советы о справедливом, уважительном и счастливом браке и семейной жизни, укрепляя семейные ценности в обществе.",
    },
    vision: {
      title: "Наше Видение",
      text: "Увеличить количество счастливых, мирных и верных семей в мире, делая общество лучше.",
    },
    values: [
      {
        icon: Heart,
        title: "Любовь",
        description: "Каждый контент создается с любовью и искренностью",
      },
      {
        icon: Users,
        title: "Общество",
        description: "Мы привержены служению нашему обществу",
      },
      {
        icon: BookOpen,
        title: "Знание",
        description: "Полезная информация на основе исламских и научных принципов",
      },
      {
        icon: Volume2,
        title: "Просвещение",
        description: "Предоставление информации в понятной форме каждому",
      },
      {
        icon: BarChart3,
        title: "Прозрачность",
        description: "Работа с реальными историями и статистикой",
      },
      {
        icon: Shield,
        title: "Безопасность",
        description: "Защита конфиденциальности и информации пользователей",
      },
    ],
    team: {
      title: "Наша Команда",
      description: "С глубоким опытом и любовью",
    },
    team_members: [
      {
        name: "Dr Samariddin Nurmamatov",
        role: "Основатель",
        bio: "Более 20 лет опыта. PhD в области семейной психологии.",
        image: "/team/member-1.jpg",
      },
      {
        name: "Nusrat Nur",
        role: "Специалист по семейным вопросам",
        bio: "Профессор университета. Написала 50+ книг о семье и счастливом браке.",
        image: "/team/member-2.jpg",
      },
      {
        name: "Shodmonov Oktyabr",
        role: "Советник",
        bio: "Глубокие знания исламских наук. Эксперт по советам молодежи.",
        image: "/team/member-3.jpg",
      },
    ],
    features: {
      title: "Наши Услуги",
      items: [
        {
          title: "Книги",
          description: "50+ книг о справедливом браке и счастливой семье",
        },
        {
          title: "Аудиокниги",
          description: "100+ часов аудиоконтента с профессиональным нарратором",
        },
        {
          title: "Статьи",
          description: "Новые статьи и советы каждую неделю",
        },
        {
          title: "Видео",
          description: "Видео советы от известных специалистов и улемов",
        },
        {
          title: "Тесты",
          description: "Интерактивные тесты и викторины",
        },
        {
          title: "Форум",
          description: "Обмен идеями и опытом с семьями",
        },
      ],
    },
    contact: {
      title: "Связаться с нами",
      email: "info@baxtiyor-oila.com",
      phone: "+998 (90) 123-45-67",
      address: "Ташкент, Узбекистан",
    },
  },
  en: {
    title: "About Us",
    subtitle: "Bakhtiyar Aila - Platform for Ethical Marriage and Happy Family",
    description:
      "We are created to provide young people, couples and families with complete information about ethical marriage, happy relationships and family values.",
    mission: {
      title: "Our Mission",
      text: "To provide every young person with useful information and advice on ethical, respectful and happy marriage and family life, strengthening family values in society.",
    },
    vision: {
      title: "Our Vision",
      text: "To increase the number of happy, peaceful and loyal families in the world, making society better.",
    },
    values: [
      {
        icon: Heart,
        title: "Love",
        description: "Every content is created with love and sincerity",
      },
      {
        icon: Users,
        title: "Community",
        description: "We are committed to serving our community",
      },
      {
        icon: BookOpen,
        title: "Knowledge",
        description: "Useful information based on Islamic and scientific principles",
      },
      {
        icon: Volume2,
        title: "Enlightenment",
        description: "Providing information in an understandable way to everyone",
      },
      {
        icon: BarChart3,
        title: "Transparency",
        description: "Working with real stories and statistics",
      },
      {
        icon: Shield,
        title: "Security",
        description: "Protection of user privacy and information",
      },
    ],
    team: {
      title: "Our Team",
      description: "With deep experience and love",
    },
    team_members: [
      {
        name: "Dr Samariddin Nurmamatov",
        role: "Founder",
        bio: "Over 20 years of experience. PhD in Family Psychology.",
        image: "/team/member-1.jpg",
      },
      {
        name: "Nusrat Nur",
        role: "Family Specialist",
        bio: "University Professor. Written 50+ books on family and happy marriage.",
        image: "/team/member-2.jpg",
      },
      {
        name: "Shodmonov Oktyabr",
        role: "Advisor",
        bio: "Deep knowledge of Islamic sciences. Youth counseling expert.",
        image: "/team/member-3.jpg",
      },
    ],
    features: {
      title: "Our Services",
      items: [
        {
          title: "Books",
          description: "50+ books on ethical marriage and happy family",
        },
        {
          title: "Audiobooks",
          description: "100+ hours of audio content with professional narrator",
        },
        {
          title: "Articles",
          description: "New articles and advice every week",
        },
        {
          title: "Videos",
          description: "Video advice from famous experts and scholars",
        },
        {
          title: "Tests",
          description: "Interactive tests and quizzes",
        },
        {
          title: "Forum",
          description: "Share ideas and experiences with families",
        },
      ],
    },
    contact: {
      title: "Contact Us",
      email: "info@baxtiyor-oila.com",
      phone: "+998 (90) 123-45-67",
      address: "Tashkent, Uzbekistan",
    },
  },
}

export default function AboutPage() {
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)

  const t = translations[language]

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as "uz" | "ru" | "en" | null
    if (savedLanguage && ["uz", "ru", "en"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
      document.documentElement.lang = savedLanguage
    }
  }, [])

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-background text-foreground min-h-screen">
        <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="py-20 px-4 md:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-text-balance">{t.title}</h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-4">{t.subtitle}</p>
              <p className="text-base md:text-lg text-foreground/80">{t.description}</p>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="py-16 px-4 md:px-8 max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-card p-8 rounded-xl shadow-sm">
                <h2 className="text-2xl font-bold mb-4 text-primary">{t.mission.title}</h2>
                <p className="text-foreground/80 leading-relaxed">{t.mission.text}</p>
              </div>
              <div className="bg-card p-8 rounded-xl shadow-sm">
                <h2 className="text-2xl font-bold mb-4 text-secondary">{t.vision.title}</h2>
                <p className="text-foreground/80 leading-relaxed">{t.vision.text}</p>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="py-16 px-4 md:px-8 bg-muted/30">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Bizning Qadriyatlar</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {t.values.map((value, idx) => {
                  const IconComponent = value.icon
                  return (
                    <div key={idx} className="bg-card p-6 rounded-xl text-center hover:shadow-md transition-all">
                      <IconComponent className="w-12 h-12 mx-auto mb-4 text-primary" />
                      <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                      <p className="text-foreground/70">{value.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Features */}
          <section className="py-16 px-4 md:px-8 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">{t.features.title}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {t.features.items.map((item, idx) => (
                <div key={idx} className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 rounded-xl">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Team */}
          <section className="py-16 px-4 md:px-8 bg-muted/30">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4">{t.team.title}</h2>
              <p className="text-center text-muted-foreground mb-12">{t.team.description}</p>
              <div className="grid md:grid-cols-3 gap-8">
                {t.team_members.map((member, idx) => (
                  <div
                    key={idx}
                    className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="h-48 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-5xl font-bold">{member.name.charAt(0)}</div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                      <p className="text-primary font-semibold mb-3">{member.role}</p>
                      <p className="text-foreground/70 text-sm">{member.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="py-16 px-4 md:px-8 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-12 rounded-2xl text-center">
              <h2 className="text-3xl font-bold mb-8">{t.contact.title}</h2>
              <div className="space-y-4">
                <p className="text-lg">
                  <strong>Email:</strong> {t.contact.email}
                </p>
                <p className="text-lg">
                  <strong>Phone:</strong> {t.contact.phone}
                </p>
                <p className="text-lg">
                  <strong>Address:</strong> {t.contact.address}
                </p>
              </div>
            </div>
          </section>
        </main>
        <Footer language={language} />
      </div>
    </div>
  )
}
