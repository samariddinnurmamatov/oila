export interface Testimonial {
  id: string
  name: {
    uz: string
    ru: string
    en: string
  }
  relationship: {
    uz: string
    ru: string
    en: string
  }
  text: {
    uz: string
    ru: string
    en: string
  }
  avatar: string
  rating: number
  location: {
    uz: string
    ru: string
    en: string
  }
}

export const testimonialsData: Testimonial[] = [
  {
    id: "1",
    name: {
      uz: "Dildora va Jamshid",
      ru: "Дилдора и Джамшид",
      en: "Dildora and Jamshid",
    },
    relationship: {
      uz: "Turmush o'rtaqlari",
      ru: "Супруги",
      en: "Spouses",
    },
    text: {
      uz: "Bu platforma bizning nikohimizni yangi darajaga ko'targan. Maslahatlar va maqolalar juda foydali bo'ldi. Hozir biz yanada baxtliroq!",
      ru: "Эта платформа подняла наш брак на новый уровень. Советы и статьи были очень полезны. Теперь мы намного счастливее!",
      en: "This platform has taken our marriage to a new level. The advice and articles have been very helpful. Now we are much happier!",
    },
    avatar: "/avatars/avatar-1.jpg",
    rating: 5,
    location: {
      uz: "Tashkent",
      ru: "Ташкент",
      en: "Tashkent",
    },
  },
  {
    id: "2",
    name: {
      uz: "Gulnora va Sardor",
      ru: "Гульнора и Сардор",
      en: "Gulnora and Sardor",
    },
    relationship: {
      uz: "Turmush o'rtaqlari",
      ru: "Супруги",
      en: "Spouses",
    },
    text: {
      uz: "Audio kitoblar juda foydali. Mashhur kishilar bilan intervyular meni juda ilhom berdi.",
      ru: "Аудиокниги очень полезны. Интервью с известными людьми меня очень вдохновили.",
      en: "Audio books are very useful. Interviews with famous people inspired me a lot.",
    },
    avatar: "/avatars/avatar-2.jpg",
    rating: 5,
    location: {
      uz: "Samarkand",
      ru: "Самарканд",
      en: "Samarkand",
    },
  },
  {
    id: "3",
    name: {
      uz: "Zainab va Ali",
      ru: "Зайнаб и Али",
      en: "Zainab and Ali",
    },
    relationship: {
      uz: "Turmush o'rtaqlari",
      ru: "Супруги",
      en: "Spouses",
    },
    text: {
      uz: "Bolalar tarbiyasi bo'limi bizga juda ko'p yordam berdi. Usullari simple lekin juda samarali!",
      ru: "Раздел по воспитанию детей помог нам очень много. Методы простые, но очень эффективные!",
      en: "The child development section helped us a lot. The methods are simple but very effective!",
    },
    avatar: "/avatars/avatar-3.jpg",
    rating: 4.9,
    location: {
      uz: "Bukhara",
      ru: "Бухара",
      en: "Bukhara",
    },
  },
  {
    id: "4",
    name: {
      uz: "Sevara va Miroj",
      ru: "Севара и Мирож",
      en: "Sevara and Miroj",
    },
    relationship: {
      uz: "Turmush o'rtaqlari",
      ru: "Супруги",
      en: "Spouses",
    },
    text: {
      uz: "Maqolalar haqiqiy hayot situatsiyalaridan iborat. Ular bizga muammolarni hal qilishda yordam berdi.",
      ru: "Статьи основаны на реальных жизненных ситуациях. Они помогли нам решить проблемы.",
      en: "The articles are based on real life situations. They helped us solve problems.",
    },
    avatar: "/avatars/avatar-4.jpg",
    rating: 5,
    location: {
      uz: "Fergana",
      ru: "Фергона",
      en: "Fergana",
    },
  },
  {
    id: "5",
    name: {
      uz: "Nozima va Kamol",
      ru: "Нозима и Камол",
      en: "Nozima and Kamol",
    },
    relationship: {
      uz: "Turmush o'rtaqlari",
      ru: "Супруги",
      en: "Spouses",
    },
    text: {
      uz: "Test va quizlar meni o'zim haqida ko'proq bilib olishga yordam berdi. Hozir nikohimiz yanada mustahkam!",
      ru: "Тесты и викторины помогли мне лучше узнать себя. Теперь наш брак еще крепче!",
      en: "Tests and quizzes helped me know myself better. Now our marriage is even stronger!",
    },
    avatar: "/avatars/avatar-5.jpg",
    rating: 4.8,
    location: {
      uz: "Andijan",
      ru: "Андижан",
      en: "Andijan",
    },
  },
  {
    id: "6",
    name: {
      uz: "Madina va Aziz",
      ru: "Мадина и Азиз",
      en: "Madina and Aziz",
    },
    relationship: {
      uz: "Turmush o'rtaqlari",
      ru: "Супруги",
      en: "Spouses",
    },
    text: {
      uz: "Biz yangi turmushga adashdik va bu platform bizga yo'l ko'rsatdi. Hammasi juda professionalno qilgan!",
      ru: "Мы только что вступили в брак и эта платформа показала нам путь. Всё очень профессионально сделано!",
      en: "We just got married and this platform showed us the way. Everything is done very professionally!",
    },
    avatar: "/avatars/avatar-6.jpg",
    rating: 5,
    location: {
      uz: "Khiva",
      ru: "Хива",
      en: "Khiva",
    },
  },
]
