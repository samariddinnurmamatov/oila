export type Language = "uz" | "ru" | "en"

export interface TranslationSet {
  uz: string
  ru: string
  en: string
}

export const translations = {
  // Navigation
  home: {
    uz: "Bosh sahifa",
    ru: "Главная",
    en: "Home",
  } as TranslationSet,
  books: {
    uz: "Kitoblar",
    ru: "Книги",
    en: "Books",
  } as TranslationSet,
  audio: {
    uz: "Audio",
    ru: "Аудио",
    en: "Audio",
  } as TranslationSet,
  articles: {
    uz: "Maqolalar",
    ru: "Статьи",
    en: "Articles",
  } as TranslationSet,
  quiz: {
    uz: "Test",
    ru: "Тест",
    en: "Quiz",
  } as TranslationSet,
  about: {
    uz: "Biz haqida",
    ru: "О нас",
    en: "About",
  } as TranslationSet,

  // Common
  read: {
    uz: "O'qish",
    ru: "Читать",
    en: "Read",
  } as TranslationSet,
  download: {
    uz: "Yuklab olish",
    ru: "Скачать",
    en: "Download",
  } as TranslationSet,
  play: {
    uz: "Tinglash",
    ru: "Слушать",
    en: "Listen",
  } as TranslationSet,
  stop: {
    uz: "To'xtatish",
    ru: "Остановить",
    en: "Stop",
  } as TranslationSet,
  share: {
    uz: "Ulashish",
    ru: "Поделиться",
    en: "Share",
  } as TranslationSet,
  minutes: {
    uz: "daqiqa",
    ru: "минут",
    en: "minutes",
  } as TranslationSet,
  views: {
    uz: "Ko'rildi",
    ru: "Просмотры",
    en: "Views",
  } as TranslationSet,
  rating: {
    uz: "Reyting",
    ru: "Рейтинг",
    en: "Rating",
  } as TranslationSet,

  // Features
  familyHome: {
    uz: "Baxtiyor Oila",
    ru: "Счастливая семья",
    en: "Happy Family",
  } as TranslationSet,
  familyDescription: {
    uz: "Baxtli oila, halol juftlik va oila qurishda maslahatlar",
    ru: "Счастливая семья, справедливый брак и советы по построению семьи",
    en: "Happy families, ethical marriages and family building advice",
  } as TranslationSet,
  getStarted: {
    uz: "Boshlash",
    ru: "Начать",
    en: "Get Started",
  } as TranslationSet,
  viewArticles: {
    uz: "Maqolalarni ko'rish",
    ru: "Смотреть статьи",
    en: "View Articles",
  } as TranslationSet,

  // Blog
  blogArticles: {
    uz: "Oila Haqida Maqolalar",
    ru: "Статьи о семье",
    en: "Family Articles",
  } as TranslationSet,
  search: {
    uz: "Qidirish...",
    ru: "Поиск...",
    en: "Search...",
  } as TranslationSet,
  category: {
    uz: "Bo'lim",
    ru: "Категория",
    en: "Category",
  } as TranslationSet,
  sort: {
    uz: "Tartibi",
    ru: "Сортировка",
    en: "Sort by",
  } as TranslationSet,
  newest: {
    uz: "Yangi",
    ru: "Новые",
    en: "Newest",
  } as TranslationSet,
  noArticles: {
    uz: "Maqola topilmadi",
    ru: "Статьи не найдены",
    en: "No articles found",
  } as TranslationSet,

  // Quiz
  quizzes: {
    uz: "Testlar va Viktorinalar",
    ru: "Тесты и викторины",
    en: "Quizzes and Tests",
  } as TranslationSet,
  takeQuiz: {
    uz: "Testni oʻtish",
    ru: "Пройти тест",
    en: "Take Quiz",
  } as TranslationSet,
  quizCompleted: {
    uz: "Siz test tugattingiz!",
    ru: "Вы завершили тест!",
    en: "Quiz Completed!",
  } as TranslationSet,

  // Footer
  privacy: {
    uz: "Maxfiylik siyosati",
    ru: "Политика конфиденциальности",
    en: "Privacy Policy",
  } as TranslationSet,
  terms: {
    uz: "Shartlar",
    ru: "Условия использования",
    en: "Terms",
  } as TranslationSet,
  copyright: {
    uz: "Barcha huquqlar himoyalangan",
    ru: "Все права защищены",
    en: "All rights reserved",
  } as TranslationSet,
}

export const getTranslation = (key: keyof typeof translations, lang: Language): string => {
  return translations[key]?.[lang] || translations[key]?.["en"] || ""
}
