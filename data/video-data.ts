export interface VideoAdvice {
  id: string
  title: {
    uz: string
    ru: string
    en: string
  }
  speaker: string
  description: {
    uz: string
    ru: string
    en: string
  }
  duration: string
  category: string
  thumbnail: string
  videoUrl: string
  rating: number
  views: number
}

export const videoAdvicesData: VideoAdvice[] = [
  {
    id: "1",
    title: {
      uz: "Erga va Xotinga Yaxshilik Qilish",
      ru: "Делать добро мужу и жене",
      en: "Doing Good to Husband and Wife",
    },
    speaker: "Dr. Abdullayev Alisher",
    description: {
      uz: "Nikohda bir-biriga yaxshilik qilishning ahamiyati va usullari",
      ru: "Важность и методы делания добра друг другу в браке",
      en: "Importance and methods of doing good to each other in marriage",
    },
    duration: "12:45",
    category: "Nikoh",
    thumbnail: "/video-thumbnails/video-1.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    rating: 4.9,
    views: 5200,
  },
  {
    id: "2",
    title: {
      uz: "Bolalar Tarbiyasida Sabr",
      ru: "Терпение в воспитании детей",
      en: "Patience in Raising Children",
    },
    speaker: "Prof. Fatima Xurramova",
    description: {
      uz: "Bolalar tarbiyasida sabr va chidamning roli",
      ru: "Роль терпения и выносливости в воспитании детей",
      en: "The role of patience and endurance in raising children",
    },
    duration: "14:20",
    category: "Oila",
    thumbnail: "/video-thumbnails/video-2.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    rating: 4.8,
    views: 4800,
  },
  {
    id: "3",
    title: {
      uz: "Moliyaviy Mas'uliyat",
      ru: "Финансовая ответственность",
      en: "Financial Responsibility",
    },
    speaker: "Eng. Muhammad Karim",
    description: {
      uz: "Oilada pul boshqarish va moliyaviy mas'uliyat",
      ru: "Управление деньгами и финансовая ответственность в семье",
      en: "Money management and financial responsibility in the family",
    },
    duration: "11:30",
    category: "Oila",
    thumbnail: "/video-thumbnails/video-3.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    rating: 4.7,
    views: 3900,
  },
  {
    id: "4",
    title: {
      uz: "Munosabatlarda Hurmat",
      ru: "Уважение в отношениях",
      en: "Respect in Relationships",
    },
    speaker: "Dr. Aisha Muhammad",
    description: {
      uz: "Nikohda hurmatning ahamiyati",
      ru: "Важность уважения в браке",
      en: "Importance of respect in marriage",
    },
    duration: "13:15",
    category: "Nikoh",
    thumbnail: "/video-thumbnails/video-4.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    rating: 4.9,
    views: 6100,
  },
  {
    id: "5",
    title: {
      uz: "Oila Munasabatlari",
      ru: "Семейные отношения",
      en: "Family Relations",
    },
    speaker: "Imam Bukhari",
    description: {
      uz: "Oila a'zolari o'rtasida yaxshi munosabatlar yaratish",
      ru: "Создание хороших отношений между членами семьи",
      en: "Creating good relations between family members",
    },
    duration: "15:40",
    category: "Oila",
    thumbnail: "/video-thumbnails/video-5.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    rating: 4.8,
    views: 5400,
  },
  {
    id: "6",
    title: {
      uz: "Vafa va Ishonch",
      ru: "Верность и доверие",
      en: "Loyalty and Trust",
    },
    speaker: "Dr. Abdullayev Alisher",
    description: {
      uz: "Nikohda vafa va ishonchni saqlashning sirlari",
      ru: "Секреты сохранения верности и доверия в браке",
      en: "Secrets of maintaining loyalty and trust in marriage",
    },
    duration: "12:50",
    category: "Nikoh",
    thumbnail: "/video-thumbnails/video-6.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    rating: 4.9,
    views: 7200,
  },
]
