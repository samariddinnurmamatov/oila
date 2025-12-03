export interface Article {
  id: string
  title: {
    uz: string
    ru: string
    en: string
  }
  excerpt: {
    uz: string
    ru: string
    en: string
  }
  content: {
    uz: string
    ru: string
    en: string
  }
  author: string
  date: string
  readTime: string
  category: string
  views: number
  likes: number
  thumbnail: string
}

export const articlesData: Article[] = [
  {
    id: "1",
    title: {
      uz: "Halol Nikohda Ishonch Qanday Tiklash Kerak",
      ru: "Как восстановить доверие в справедливом браке",
      en: "How to Restore Trust in an Ethical Marriage",
    },
    excerpt: {
      uz: "Ishonch nikohning asosi. Agar ishonch trikilmasa, nikoh oilaga aylanmaydi.",
      ru: "Доверие - основа брака. Если доверие восстановить, брак становится семьей.",
      en: "Trust is the foundation of marriage. If trust is restored, marriage becomes a family.",
    },
    content: {
      uz: "Halol nikohda ishonch juda muhimdir. Har qachon ishonch trik bo'lsa, nikohni kutubga aylantiradigan muammo paydo bo'ladi.\n\nIshonchni tiklash uchun:\n1. Samimiyat bilan gapirish\n2. Bir-biringizni tinglash\n3. Xatoni tan olish\n4. Vaqt berib yuborish\n5. Sabr qilish\n\nBu jarayonning vaqti uzoq bo'lishi mumkin, ammo natijasi ajoyib bo'ladi.",
      ru: "Доверие очень важно в справедливом браке. Когда доверие нарушается, возникают проблемы, которые портят брак.\n\nДля восстановления доверия:\n1. Говорить с искренностью\n2. Слушать друг друга\n3. Признать ошибку\n4. Дать время\n5. Быть терпеливым\n\nЭтот процесс может быть долгим, но результат будет замечательным.",
      en: "Trust is very important in an ethical marriage. When trust is broken, problems arise that damage the marriage.\n\nTo restore trust:\n1. Speak with sincerity\n2. Listen to each other\n3. Acknowledge the mistake\n4. Give time\n5. Be patient\n\nThis process may be long, but the result will be wonderful.",
    },
    author: "Dr. Abdullayev Alisher",
    date: "2025-01-15",
    readTime: "8 min",
    category: "Nikoh",
    views: 2500,
    likes: 450,
    thumbnail: "/articles/article-1.jpg",
  },
  {
    id: "2",
    title: {
      uz: "Bolalar Tarbiyasida Sabr va Mehr",
      ru: "Терпение и любовь в воспитании детей",
      en: "Patience and Love in Raising Children",
    },
    excerpt: {
      uz: "Bolalar tarbiyasi ota-onaning eng muhim mas'uliyati. Sabr va mehr bilan o'stirganlar baxtli bo'ladi.",
      ru: "Воспитание детей - самая важная ответственность родителей. Те, кто воспитывает с терпением и любовью, будут счастливы.",
      en: "Raising children is the most important responsibility of parents. Those who raise with patience and love will be happy.",
    },
    content: {
      uz: "Bolalar tarbiyasida sabr va mehr juda muhimdir. Bolalar to'g'ri tarbiyalanganda, ular oila va jamiyatning ta'ki bo'ladi.\n\nSabr va mehrni qo'llash uchun:\n1. Bolalarni sevish\n2. Ularning xatolarini kechirish\n3. O'zlarining xatolarini tan olish\n4. Misolga amal qilish\n5. Kundalik muloqot qilish",
      ru: "Терпение и любовь очень важны в воспитании детей. Когда дети правильно воспитаны, они становятся опорой семьи и общества.\n\nДля применения терпения и любви:\n1. Любить детей\n2. Прощать их ошибки\n3. Признавать свои ошибки\n4. Быть примером\n5. Общаться ежедневно",
      en: "Patience and love are very important in raising children. When children are properly raised, they become the support of family and society.\n\nTo apply patience and love:\n1. Love your children\n2. Forgive their mistakes\n3. Acknowledge your own mistakes\n4. Be an example\n5. Communicate daily",
    },
    author: "Prof. Fatima Xurramova",
    date: "2025-01-10",
    readTime: "10 min",
    category: "Oila",
    views: 3200,
    likes: 620,
    thumbnail: "/articles/article-2.jpg",
  },
  {
    id: "3",
    title: {
      uz: "Oila Munasabatlarini Mustahkamlash",
      ru: "Укрепление семейных отношений",
      en: "Strengthening Family Relationships",
    },
    excerpt: {
      uz: "Oila a'zolari o'rtasida yaxshi munosabatlar qurish uchun neler kerak. Har bir a'zoning roli muhim.",
      ru: "Что нужно для создания хороших отношений между членами семьи. Роль каждого члена важна.",
      en: "What is needed to build good relationships between family members. The role of each member is important.",
    },
    content: {
      uz: "Oila munasabatlari mustahkamlash uchun:\n1. Bir-birini qadrlashtirish\n2. Har biriga vaqt qoqlash\n3. Muammolarni birga hal qilish\n4. Sevgini ifodalash\n5. Muhtariyatni saqlash\n\nBu qilmalar oilani kuchliroq qiladi.",
      ru: "Для укрепления семейных отношений:\n1. Ценить друг друга\n2. Уделять время каждому\n3. Решать проблемы вместе\n4. Выражать любовь\n5. Сохранять уважение\n\nЭти действия делают семью сильнее.",
      en: "To strengthen family relationships:\n1. Value each other\n2. Spend time with each other\n3. Solve problems together\n4. Express love\n5. Maintain respect\n\nThese actions make the family stronger.",
    },
    author: "Dr. Muhammad Karim",
    date: "2025-01-05",
    readTime: "7 min",
    category: "Oila",
    views: 1800,
    likes: 380,
    thumbnail: "/articles/article-3.jpg",
  },
  {
    id: "4",
    title: {
      uz: "Moliyaviy Mas'uliyat va Oila",
      ru: "Финансовая ответственность и семья",
      en: "Financial Responsibility and Family",
    },
    excerpt: {
      uz: "Pul oilada muhim rol o'ynaydida. To'g'ri boshqarish kerak.",
      ru: "Деньги играют важную роль в семье. Необходимо правильно управлять.",
      en: "Money plays an important role in the family. It must be managed properly.",
    },
    content: {
      uz: "Oilada moliyaviy mas'uliyat:\n1. Byudjet yaratish\n2. Xarajlarni boshqarish\n3. Kelajakka tayyorgarlik\n4. Shaffoflik\n5. Birga qaror qilish",
      ru: "Финансовая ответственность в семье:\n1. Создать бюджет\n2. Управлять расходами\n3. Подготовка к будущему\n4. Прозрачность\n5. Принимать решения вместе",
      en: "Financial responsibility in the family:\n1. Create a budget\n2. Manage expenses\n3. Prepare for the future\n4. Transparency\n5. Make decisions together",
    },
    author: "Eng. Ahmad Rizaev",
    date: "2024-12-28",
    readTime: "9 min",
    category: "Oila",
    views: 1400,
    likes: 280,
    thumbnail: "/articles/article-4.jpg",
  },
  {
    id: "5",
    title: {
      uz: "Vafa - Nikohning Pushlushi",
      ru: "Верность - украшение брака",
      en: "Loyalty - The Ornament of Marriage",
    },
    excerpt: {
      uz: "Vafa halol nikohning asosiy xususiyatidir. Vafasiz nikoh mavjud emas.",
      ru: "Верность - основная характеристика справедливого брака. Без верности брака не может быть.",
      en: "Loyalty is the main characteristic of an ethical marriage. There is no marriage without loyalty.",
    },
    content: {
      uz: "Vafa nikohda juda muhim. Vafasiz nikoh erishilmaydi. Vafani saqlash uchun:\n1. Nikohga intilish\n2. Temptatsiyalardan saqlash\n3. O'zaro hurmat\n4. Yana vafani uchun\n5. Har kuni yangilash",
      ru: "Верность очень важна в браке. Без верности брак невозможен. Для сохранения верности:\n1. Стремиться к браку\n2. Защищать от искушений\n3. Взаимное уважение\n4. Снова верность\n5. Обновлять каждый день",
      en: "Loyalty is very important in marriage. Marriage is impossible without loyalty. To preserve loyalty:\n1. Aspire to marriage\n2. Protect from temptations\n3. Mutual respect\n4. Again loyalty\n5. Renew every day",
    },
    author: "Imam Bukhari",
    date: "2024-12-20",
    readTime: "6 min",
    category: "Nikoh",
    views: 2100,
    likes: 510,
    thumbnail: "/articles/article-5.jpg",
  },
  {
    id: "6",
    title: {
      uz: "Oila Konfliktlarini Hal Qilish",
      ru: "Разрешение семейных конфликтов",
      en: "Resolving Family Conflicts",
    },
    excerpt: {
      uz: "Har qanday oilada muammolar bo'ladi. Ularni to'g'ri hal qilish kerak.",
      ru: "В каждой семье есть проблемы. Их нужно решать правильно.",
      en: "Every family has problems. They must be solved correctly.",
    },
    content: {
      uz: "Oila konfliktlarini hal qilish uchun:\n1. Tinglash\n2. Tushunish\n3. Tafakkur\n4. Muhokama\n5. Hal\n\nBu jarayon vaqt talab qiladi.",
      ru: "Для разрешения семейных конфликтов:\n1. Слушать\n2. Понимать\n3. Размышлять\n4. Обсуждать\n5. Решить\n\nЭтот процесс требует времени.",
      en: "To resolve family conflicts:\n1. Listen\n2. Understand\n3. Reflect\n4. Discuss\n5. Resolve\n\nThis process takes time.",
    },
    author: "Dr. Aisha Muhammad",
    date: "2024-12-15",
    readTime: "8 min",
    category: "Nikoh",
    views: 1600,
    likes: 340,
    thumbnail: "/articles/article-6.jpg",
  },
  {
    id: "7",
    title: {
      uz: "Yoshlar Nikohga Tayyorgarlik",
      ru: "Подготовка молодежи к браку",
      en: "Youth Preparation for Marriage",
    },
    excerpt: {
      uz: "Nikohga tayyorgarlik ko'rsatish yoshlar uchun juda muhim. To'g'ri tayyorgarlik baxtli nikohning kalitidir.",
      ru: "Подготовка к браку очень важна для молодежи. Правильная подготовка - ключ к счастливому браку.",
      en: "Preparing for marriage is very important for young people. Proper preparation is the key to a happy marriage.",
    },
    content: {
      uz: "Yoshlar nikohga tayyorgarlik ko'rsatish:\n1. Diniy bilimlar\n2. Psixologik tayyorgarlik\n3. Moliyaviy tayyorgarlik\n4. Oilaviy qadriyatlar\n5. Mas'uliyatni tushunish\n\nBu tayyorgarlik muvaffaqiyatli nikoh uchun zarur.",
      ru: "Подготовка молодежи к браку:\n1. Религиозные знания\n2. Психологическая подготовка\n3. Финансовая подготовка\n4. Семейные ценности\n5. Понимание ответственности\n\nЭта подготовка необходима для успешного брака.",
      en: "Preparing youth for marriage:\n1. Religious knowledge\n2. Psychological preparation\n3. Financial preparation\n4. Family values\n5. Understanding responsibility\n\nThis preparation is necessary for a successful marriage.",
    },
    author: "Dr Samariddin Nurmamatov",
    date: "2024-12-10",
    readTime: "12 min",
    category: "Nikoh",
    views: 2800,
    likes: 580,
    thumbnail: "/articles/article-7.jpg",
  },
  {
    id: "8",
    title: {
      uz: "Oila Sog'lig'i va Baxt",
      ru: "Здоровье семьи и счастье",
      en: "Family Health and Happiness",
    },
    excerpt: {
      uz: "Oila a'zolarining sog'lig'i oilaning umumiy baxtiga ta'sir qiladi. Sog'liqni saqlash muhimdir.",
      ru: "Здоровье членов семьи влияет на общее счастье семьи. Важно поддерживать здоровье.",
      en: "The health of family members affects the overall happiness of the family. It is important to maintain health.",
    },
    content: {
      uz: "Oila sog'lig'ini saqlash:\n1. To'g'ri ovqatlanish\n2. Muntazam jismoniy mashqlar\n3. Ruhiy salomatlik\n4. Muntazam tibbiy ko'rik\n5. O'zaro qo'llab-quvvatlash\n\nSog'liq - oila baxtining asosi.",
      ru: "Поддержание здоровья семьи:\n1. Правильное питание\n2. Регулярные физические упражнения\n3. Психическое здоровье\n4. Регулярные медицинские осмотры\n5. Взаимная поддержка\n\nЗдоровье - основа семейного счастья.",
      en: "Maintaining family health:\n1. Proper nutrition\n2. Regular physical exercise\n3. Mental health\n4. Regular medical checkups\n5. Mutual support\n\nHealth is the foundation of family happiness.",
    },
    author: "Dr. Zainab Al-Rashid",
    date: "2024-12-05",
    readTime: "9 min",
    category: "Oila",
    views: 1900,
    likes: 420,
    thumbnail: "/articles/article-8.jpg",
  },
  {
    id: "9",
    title: {
      uz: "Oila Vaqtini Qanday Boshqarish",
      ru: "Как управлять семейным временем",
      en: "How to Manage Family Time",
    },
    excerpt: {
      uz: "Vaqtni to'g'ri boshqarish oila munosabatlarini yaxshilaydi. Har bir a'zoga vaqt ajratish muhim.",
      ru: "Правильное управление временем улучшает семейные отношения. Важно уделять время каждому члену.",
      en: "Proper time management improves family relationships. It is important to spend time with each member.",
    },
    content: {
      uz: "Oila vaqtini boshqarish:\n1. Rejalashtirish\n2. Oilaviy tadbirlar\n3. Birga ovqatlanish\n4. Hordiq vaqt\n5. Muammolarni hal qilish uchun vaqt\n\nVaqt - eng qimmatbaho resurs.",
      ru: "Управление семейным временем:\n1. Планирование\n2. Семейные мероприятия\n3. Совместное питание\n4. Время для отдыха\n5. Время для решения проблем\n\nВремя - самый ценный ресурс.",
      en: "Managing family time:\n1. Planning\n2. Family events\n3. Eating together\n4. Rest time\n5. Time to solve problems\n\nTime is the most valuable resource.",
    },
    author: "Nusrat Nur",
    date: "2024-11-30",
    readTime: "7 min",
    category: "Oila",
    views: 2200,
    likes: 490,
    thumbnail: "/articles/article-9.jpg",
  },
  {
    id: "10",
    title: {
      uz: "Oila Qadriyatlari va An'analar",
      ru: "Семейные ценности и традиции",
      en: "Family Values and Traditions",
    },
    excerpt: {
      uz: "Oila qadriyatlari va an'analari oilani birlashtiradi va kuchliroq qiladi.",
      ru: "Семейные ценности и традиции объединяют семью и делают ее сильнее.",
      en: "Family values and traditions unite the family and make it stronger.",
    },
    content: {
      uz: "Oila qadriyatlari va an'analari:\n1. Diniy qadriyatlar\n2. Oila an'analari\n3. Ajdodlarni hurmat qilish\n4. Oilaviy bayramlar\n5. Qadriyatlarni avlodlarga o'tkazish\n\nBu qadriyatlar oilani mustahkamlaydi.",
      ru: "Семейные ценности и традиции:\n1. Религиозные ценности\n2. Семейные традиции\n3. Уважение к предкам\n4. Семейные праздники\n5. Передача ценностей потомкам\n\nЭти ценности укрепляют семью.",
      en: "Family values and traditions:\n1. Religious values\n2. Family traditions\n3. Respect for ancestors\n4. Family holidays\n5. Passing values to descendants\n\nThese values strengthen the family.",
    },
    author: "Shodmonov Oktyabr",
    date: "2024-11-25",
    readTime: "10 min",
    category: "Oila",
    views: 2600,
    likes: 550,
    thumbnail: "/articles/article-10.jpg",
  },
  {
    id: "11",
    title: {
      uz: "Er-Xotin Munosabatlarida Muloqot",
      ru: "Общение в отношениях между мужем и женой",
      en: "Communication in Husband-Wife Relationships",
    },
    excerpt: {
      uz: "Yaxshi muloqot er-xotin munosabatlarining asosidir. To'g'ri muloqot muammolarni hal qiladi.",
      ru: "Хорошее общение - основа отношений между мужем и женой. Правильное общение решает проблемы.",
      en: "Good communication is the foundation of husband-wife relationships. Proper communication solves problems.",
    },
    content: {
      uz: "Er-xotin muloqoti:\n1. Tinglash\n2. Tushunish\n3. Ochiglik\n4. Hurmat\n5. Vaqt ajratish\n\nYaxshi muloqot baxtli nikohning kalitidir.",
      ru: "Общение между мужем и женой:\n1. Слушать\n2. Понимать\n3. Открытость\n4. Уважение\n5. Уделять время\n\nХорошее общение - ключ к счастливому браку.",
      en: "Husband-wife communication:\n1. Listen\n2. Understand\n3. Openness\n4. Respect\n5. Spend time\n\nGood communication is the key to a happy marriage.",
    },
    author: "Dr. Muhammad Karim",
    date: "2024-11-20",
    readTime: "8 min",
    category: "Nikoh",
    views: 2400,
    likes: 520,
    thumbnail: "/articles/article-11.jpg",
  },
  {
    id: "12",
    title: {
      uz: "Oila Ichida Adolat",
      ru: "Справедливость в семье",
      en: "Justice in the Family",
    },
    excerpt: {
      uz: "Adolat oila ichida juda muhimdir. Har bir a'zoga adolat bilan munosabatda bo'lish kerak.",
      ru: "Справедливость очень важна в семье. Нужно относиться к каждому члену справедливо.",
      en: "Justice is very important in the family. Each member should be treated fairly.",
    },
    content: {
      uz: "Oila ichida adolat:\n1. Teng munosabat\n2. Teng huquqlar\n3. Teng mas'uliyatlar\n4. Teng imkoniyatlar\n5. Teng qadrlash\n\nAdolat oilani birlashtiradi.",
      ru: "Справедливость в семье:\n1. Равное отношение\n2. Равные права\n3. Равные обязанности\n4. Равные возможности\n5. Равное уважение\n\nСправедливость объединяет семью.",
      en: "Justice in the family:\n1. Equal treatment\n2. Equal rights\n3. Equal responsibilities\n4. Equal opportunities\n5. Equal respect\n\nJustice unites the family.",
    },
    author: "Dr. Aisha Muhammad",
    date: "2024-11-15",
    readTime: "9 min",
    category: "Oila",
    views: 2100,
    likes: 460,
    thumbnail: "/articles/article-12.jpg",
  },
]
