export interface AudioBook {
  id: string
  title: {
    uz: string
    ru: string
    en: string
  }
  author: {
    uz: string
    ru: string
    en: string
  }
  description: {
    uz: string
    ru: string
    en: string
  }
  duration: string
  narrator: string
  category: string
  audioUrl: string
  cover: string
  rating: number
  listens: number
  transcript: {
    uz: string
    ru: string
    en: string
  }
}

export const audioBooksData: AudioBook[] = [
  {
    id: "nikohning-fazilatlari",
    title: {
      uz: "Nikohning Fazilatlari",
      ru: "Достоинства брака",
      en: "Virtues of Marriage",
    },
    author: {
      uz: "Imam Bukhari",
      ru: "Imam Bukhari",
      en: "Imam Bukhari",
    },
    description: {
      uz: "Nikohning islomiy va psixologik manfaatlari. Baxtli hayot yaratishda nikohning roli.",
      ru: "Исламские и психологические преимущества брака. Роль брака в создании счастливой жизни.",
      en: "Islamic and psychological benefits of marriage. The role of marriage in creating a happy life.",
    },
    duration: "32 min",
    narrator: "Muhammad Karim",
    category: "Nikoh",
    audioUrl: "/audio/nikohning-fazilatlari.mp3",
    cover: "/audio-covers/nikohning-fazilatlari.jpg",
    rating: 4.9,
    listens: 3200,
    transcript: {
      uz: "Assalomu alaikum! Bu audio kitobda nikohning islomiy va psixologik fazilatlari haqida gaplashamiz. Nikoh - bu hayotning eng muhim qismidir. Nikohning manfaatlari:\n\n1. Ihsonlik va saodatning manbaasi\n2. Nasl tarkallashining usuli\n3. Dil va jon sokinligining kafolatchi\n4. Munosabatlarda xotinlarning roli\n5. Jamiyatda barqararliq yaratuvchi kuch",
      ru: "Ассаламу алейкум! В этой аудиокниге мы обсудим исламские и психологические преимущества брака. Брак - это самая важная часть жизни. Преимущества брака:\n\n1. Источник благодати и счастья\n2. Способ продолжения рода\n3. Гарант спокойствия сердца и духа\n4. Роль жен в отношениях\n5. Сила, создающая стабильность в обществе",
      en: "Assalamu alaikum! In this audiobook we will discuss the Islamic and psychological benefits of marriage. Marriage is the most important part of life. Benefits of marriage:\n\n1. Source of grace and happiness\n2. Method of continuation of the species\n3. Guarantee of peace of heart and soul\n4. Role of wives in relationships\n5. Force creating stability in society",
    },
  },
  {
    id: "baxtli-juftlik-sirri",
    title: {
      uz: "Baxtli Juftlik Sirri",
      ru: "Секрет счастливой пары",
      en: "Secret of Happy Couple",
    },
    author: {
      uz: "Dr. Abdullayev Alisher",
      ru: "Dr. Abdullayev Alisher",
      en: "Dr. Abdullayev Alisher",
    },
    description: {
      uz: "Nikohda baxt va saodatni saqlash uchun zarur bo'lgan tavsiyalar. Munosabatlarni saqlashning sirlari.",
      ru: "Советы, необходимые для сохранения счастья и благополучия в браке. Секреты сохранения отношений.",
      en: "Advice necessary to maintain happiness and well-being in marriage. Secrets of preserving relationships.",
    },
    duration: "28 min",
    narrator: "Fatima Xorazmiyya",
    category: "Nikoh",
    audioUrl: "/audio/baxtli-juftlik-sirri.mp3",
    cover: "/audio-covers/baxtli-juftlik-sirri.jpg",
    rating: 4.8,
    listens: 2800,
    transcript: {
      uz: "Assalomu alaikum! Baxtli juftlik yaratishning eng muhim sirlari quyidagilar:\n\n1. Kundalik muloqot\n2. Bir-birini tinglash\n3. Kichik narsalarga to'xtalmaslik\n4. Katta qadriyatlarga e'tibor berish\n5. Vafani saqlash",
      ru: "Ассаламу алейкум! Самые важные секреты создания счастливой пары:\n\n1. Ежедневное общение\n2. Слушание друг друга\n3. Невнимание к мелочам\n4. Уважение к большим ценностям\n5. Сохранение верности",
      en: "Assalamu alaikum! The most important secrets of creating a happy couple:\n\n1. Daily communication\n2. Listening to each other\n3. Not dwelling on small things\n4. Respect for big values\n5. Maintaining loyalty",
    },
  },
  {
    id: "bolalar-tarbiyasi",
    title: {
      uz: "Bolalar Tarbiyasi - Kuchli Oila Yaratish",
      ru: "Воспитание детей - создание крепкой семьи",
      en: "Raising Children - Building a Strong Family",
    },
    author: {
      uz: "Prof. Fatima Xurramova",
      ru: "Prof. Fatima Xurramova",
      en: "Prof. Fatima Xurramova",
    },
    description: {
      uz: "Bolalarni to'g'ri tarbiyalashning usullari va tavsiyalari. Psixologik va diniy nuqtai nazardan.",
      ru: "Методы и советы по правильному воспитанию детей. С психологической и религиозной точки зрения.",
      en: "Methods and advice for proper child development. From a psychological and religious perspective.",
    },
    duration: "35 min",
    narrator: "Aisha Qari",
    category: "Oila",
    audioUrl: "/audio/bolalar-tarbiyasi.mp3",
    cover: "/audio-covers/bolalar-tarbiyasi.jpg",
    rating: 4.7,
    listens: 2400,
    transcript: {
      uz: "Assalomu alaikum! Bolalarni to'g'ri tarbiyalash bu ona-otaning eng muhim mas'uliyatidir. Bolalar tarbiyasida:\n\n1. Sevgi va hurmat muhitida o'stirish\n2. Din va adab-axloq o'rgatish\n3. Mustaqil fikrlash qobiliyatini rivojlantirish\n4. Xato qildikda sabr bilan ta'lim berish\n5. Roli-rasmiylikdan saqlash",
      ru: "Ассаламу алейкум! Правильное воспитание детей - это самая важная ответственность родителей. При воспитании детей:\n\n1. Воспитание в атмосфере любви и уважения\n2. Обучение религии и морали\n3. Развитие способности к независимому мышлению\n4. Обучение с терпением при совершении ошибок\n5. Избегание формализма в ролях",
      en: "Assalamu alaikum! Proper child development is the most important responsibility of parents. In raising children:\n\n1. Raising in an atmosphere of love and respect\n2. Teaching religion and morality\n3. Developing the ability to think independently\n4. Teaching with patience when making mistakes\n5. Avoiding formalism in roles",
    },
  },
]
