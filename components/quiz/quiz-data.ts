export interface QuizQuestion {
  id: string
  questionUz: string
  questionRu: string
  questionEn: string
  options: Array<{
    id: string
    textUz: string
    textRu: string
    textEn: string
    points: number
  }>
}

export interface Quiz {
  id: string
  titleUz: string
  titleRu: string
  titleEn: string
  descriptionUz: string
  descriptionRu: string
  descriptionEn: string
  category: "readiness" | "personality" | "relationship" | "compatibility"
  questions: QuizQuestion[]
  resultCategories: Array<{
    id: string
    titleUz: string
    titleRu: string
    titleEn: string
    descriptionUz: string
    descriptionRu: string
    descriptionEn: string
    minScore: number
    maxScore: number
  }>
}

export const quizzes: Quiz[] = [
  {
    id: "marriage-readiness",
    titleUz: "Nikohga Tayyor Boʻlim",
    titleRu: "Готовы ли вы к браку",
    titleEn: "Are You Ready for Marriage",
    descriptionUz: "Nikohga tayyorligingizni aniqlang",
    descriptionRu: "Определите вашу готовность к браку",
    descriptionEn: "Determine your readiness for marriage",
    category: "readiness",
    questions: [
      {
        id: "q1",
        questionUz: "Siz dini albatta amal qiluvchi qilasan?",
        questionRu: "Вы строго следуете своей религии?",
        questionEn: "Do you strictly follow your religion?",
        options: [
          {
            id: "a",
            textUz: "Ha, dini qoidalarni to'liq amal qilaman",
            textRu: "Да, полностью следую",
            textEn: "Yes, completely",
            points: 10,
          },
          { id: "b", textUz: "Asosan amal qilaman", textRu: "Наполовину", textEn: "Partially", points: 6 },
          { id: "c", textUz: "Oʻrta darajada", textRu: "Иногда", textEn: "Sometimes", points: 3 },
          { id: "d", textUz: "Yoq", textRu: "Нет", textEn: "No", points: 0 },
        ],
      },
      {
        id: "q2",
        questionUz: "Siz moliyaviy mas'uliyat qabul qilishga tayyor misiz?",
        questionRu: "Вы готовы взять на себя финансовую ответственность?",
        questionEn: "Are you ready to take financial responsibility?",
        options: [
          { id: "a", textUz: "To'liq tayyor", textRu: "Полностью готов", textEn: "Fully ready", points: 10 },
          { id: "b", textUz: "Asosan tayyor", textRu: "В основном готов", textEn: "Mostly ready", points: 7 },
          { id: "c", textUz: "Shubhali", textRu: "Сомневаюсь", textEn: "Doubtful", points: 3 },
          { id: "d", textUz: "Tayyor emas", textRu: "Не готов", textEn: "Not ready", points: 0 },
        ],
      },
      {
        id: "q3",
        questionUz: "Oʻz ota-onalaringizni hurmat qila olmaysiz?",
        questionRu: "Можете ли вы уважать своих родителей?",
        questionEn: "Can you respect your parents?",
        options: [
          {
            id: "a",
            textUz: "Ha, to'liq hurmat qilaman",
            textRu: "Да, полностью уважаю",
            textEn: "Yes, fully respect",
            points: 10,
          },
          {
            id: "b",
            textUz: "Asosan hurmat qilaman",
            textRu: "В основном уважаю",
            textEn: "Mostly respect",
            points: 7,
          },
          { id: "c", textUz: "Ba'zi vaqtlar", textRu: "Иногда", textEn: "Sometimes", points: 4 },
          { id: "d", textUz: "Oʻrta darajada", textRu: "Редко", textEn: "Rarely", points: 1 },
        ],
      },
      {
        id: "q4",
        questionUz: "Siz o'z o'zingizga nima deb o'ylaysiz?",
        questionRu: "Как вы оцениваете себя?",
        questionEn: "How would you rate yourself?",
        options: [
          {
            id: "a",
            textUz: "Aqliy va jismoniy yaxshi",
            textRu: "Эмоционально стабилен",
            textEn: "Emotionally stable",
            points: 10,
          },
          { id: "b", textUz: "Asosan yaxshi", textRu: "В основном хорошо", textEn: "Mostly good", points: 7 },
          { id: "c", textUz: "O'rta darajada", textRu: "Среднее состояние", textEn: "Average", points: 4 },
          { id: "d", textUz: "Muammoli", textRu: "Нестабилен", textEn: "Unstable", points: 0 },
        ],
      },
      {
        id: "q5",
        questionUz: "Farzand haqida qanday fikringiz bor?",
        questionRu: "Какие ваши взгляды на детей?",
        questionEn: "What are your views on children?",
        options: [
          { id: "a", textUz: "Albatta xohlayman", textRu: "Обязательно хочу", textEn: "Definitely want", points: 9 },
          { id: "b", textUz: "Xoxlamasi ham ravona", textRu: "Может быть", textEn: "Maybe", points: 6 },
          { id: "c", textUz: "Shubhali", textRu: "Не уверен", textEn: "Unsure", points: 3 },
          { id: "d", textUz: "Xohlamasa ham ravona", textRu: "Не хочу", textEn: "No", points: 1 },
        ],
      },
    ],
    resultCategories: [
      {
        id: "not-ready",
        titleUz: "Hali Tayyor Emas",
        titleRu: "Еще не готов",
        titleEn: "Not Yet Ready",
        descriptionUz:
          "Siz nikohga hali to'liq tayyoratsiz. O'z-o'zingizni rivojlantirish va aql-idrokni oshirish kerak.",
        descriptionRu: "Вы еще не полностью готовы к браку. Нужно работать над собой.",
        descriptionEn: "You are not yet fully ready for marriage. Work on yourself first.",
        minScore: 0,
        maxScore: 20,
      },
      {
        id: "partially-ready",
        titleUz: "Qisman Tayyor",
        titleRu: "Частично готов",
        titleEn: "Partially Ready",
        descriptionUz: "Siz nikohga qisman tayyor. Ba'zi masalalarni hal qilish kerak.",
        descriptionRu: "Вы частично готовы к браку. Решите некоторые вопросы.",
        descriptionEn: "You are partially ready. Address some concerns.",
        minScore: 21,
        maxScore: 35,
      },
      {
        id: "mostly-ready",
        titleUz: "Asosan Tayyor",
        titleRu: "В основном готов",
        titleEn: "Mostly Ready",
        descriptionUz: "Siz nikohga asosan tayyorsiz. Keyingi bosqichga tayyorlaning.",
        descriptionRu: "Вы в основном готовы. Подготовьтесь к следующему этапу.",
        descriptionEn: "You are mostly ready. Prepare for the next step.",
        minScore: 36,
        maxScore: 45,
      },
      {
        id: "fully-ready",
        titleUz: "To'liq Tayyor",
        titleRu: "Полностью готов",
        titleEn: "Fully Ready",
        descriptionUz: "Tobraksiz! Siz nikohga to'liq tayyorsiz. Dastlabki qadam qo'ying.",
        descriptionRu: "Поздравляем! Вы полностью готовы к браку.",
        descriptionEn: "Congratulations! You are fully ready for marriage.",
        minScore: 46,
        maxScore: 60,
      },
    ],
  },
  {
    id: "personality-type",
    titleUz: "Shaxsiyat Turi",
    titleRu: "Тип личности",
    titleEn: "Personality Type",
    descriptionUz: "Sizning shaxsiyat turingizni aniqling",
    descriptionRu: "Определите свой тип личности",
    descriptionEn: "Find your personality type",
    category: "personality",
    questions: [
      {
        id: "p1",
        questionUz: "Muammolar bilan qanday nizomda turasiz?",
        questionRu: "Как вы решаете проблемы?",
        questionEn: "How do you solve problems?",
        options: [
          {
            id: "a",
            textUz: "Mantiqiy va rejali",
            textRu: "Логично и планомерно",
            textEn: "Logically and methodically",
            points: 3,
          },
          {
            id: "b",
            textUz: "Hissiyotlar asosida",
            textRu: "На основе чувств",
            textEn: "Based on feelings",
            points: 2,
          },
          { id: "c", textUz: "Tezroq qaror qilaman", textRu: "Быстро решаю", textEn: "Quick decisions", points: 1 },
          { id: "d", textUz: "Boshqaning maslahatini olaman", textRu: "Ищу совет", textEn: "Seek advice", points: 2 },
        ],
      },
      {
        id: "p2",
        questionUz: "Siz ichki yoki tashqi odam misiz?",
        questionRu: "Вы интроверт или экстраверт?",
        questionEn: "Are you an introvert or extrovert?",
        options: [
          { id: "a", textUz: "Ichki odam", textRu: "Интроверт", textEn: "Introvert", points: 1 },
          { id: "b", textUz: "Tashqi odam", textRu: "Экстраверт", textEn: "Extrovert", points: 3 },
          { id: "c", textUz: "O'rtasi", textRu: "Амбиверт", textEn: "Ambivert", points: 2 },
          {
            id: "d",
            textUz: "Vaziyatga bog'liq",
            textRu: "Зависит от ситуации",
            textEn: "Depends on situation",
            points: 2,
          },
        ],
      },
      {
        id: "p3",
        questionUz: "Siz qanday summa qoʻyasiz?",
        questionRu: "Как вы проводите свободное время?",
        questionEn: "How do you spend your free time?",
        options: [
          {
            id: "a",
            textUz: "Kitob oʻqiyaman yoki musiqa tinglayaman",
            textRu: "Читаю или слушаю музыку",
            textEn: "Read or listen to music",
            points: 1,
          },
          {
            id: "b",
            textUz: "Dostlar bilan vaqt oʻtkazaman",
            textRu: "Время с друзьями",
            textEn: "Time with friends",
            points: 3,
          },
          {
            id: "c",
            textUz: "Sport yoki jismoniy mashq",
            textRu: "Спорт или упражнения",
            textEn: "Sports or exercise",
            points: 2,
          },
          {
            id: "d",
            textUz: "Ijodiy ish bilan shug'ullanam",
            textRu: "Творческие занятия",
            textEn: "Creative pursuits",
            points: 2,
          },
        ],
      },
      {
        id: "p4",
        questionUz: "Yangiliklar bilan qanday nomoda bo'lasiz?",
        questionRu: "Как вы относитесь к переменам?",
        questionEn: "How do you handle change?",
        options: [
          {
            id: "a",
            textUz: "Qabul qilaman va adaptatsiya qilib oʻtaman",
            textRu: "Принимаю и адаптируюсь",
            textEn: "Accept and adapt",
            points: 3,
          },
          {
            id: "b",
            textUz: "Qiyin bo'ladi, lekin kelgandiga toʻy",
            textRu: "Сложно, но привыкаю",
            textEn: "Difficult but adjust",
            points: 2,
          },
          { id: "c", textUz: "Shunga qarshi chiqaman", textRu: "Сопротивляюсь", textEn: "Resist", points: 1 },
          { id: "d", textUz: "Belgi bermasam bo'ladi", textRu: "Мне все равно", textEn: "Indifferent", points: 1 },
        ],
      },
    ],
    resultCategories: [
      {
        id: "analytical",
        titleUz: "Analitik",
        titleRu: "Аналитик",
        titleEn: "Analytical",
        descriptionUz: "Siz mantiqiy va rejali shaxs. Masalalarni chuqur tahlil qilasiz.",
        descriptionRu: "Вы логичный и планомерный человек. Глубоко анализируете проблемы.",
        descriptionEn: "You are logical and methodical. You analyze problems deeply.",
        minScore: 0,
        maxScore: 8,
      },
      {
        id: "feeling",
        titleUz: "Hissiy",
        titleRu: "Чувственный",
        titleEn: "Feeling-Oriented",
        descriptionUz: "Siz hissiyot va empatiaga boʻg'liq shaxs. Insonlarni anglaysiz.",
        descriptionRu: "Вы чувствительный человек. Понимаете людей.",
        descriptionEn: "You are a feeling-oriented person. You understand people.",
        minScore: 9,
        maxScore: 13,
      },
    ],
  },
  {
    id: "relationship-values",
    titleUz: "Munosabat Qadriyatlari",
    titleRu: "Ценности отношений",
    titleEn: "Relationship Values",
    descriptionUz: "Munosabatlarda sizning qadriyatlaringiz nima?",
    descriptionRu: "Какие ценности важны в отношениях?",
    descriptionEn: "What relationship values matter to you?",
    category: "relationship",
    questions: [
      {
        id: "r1",
        questionUz: "Munosabatda eng muhim nima?",
        questionRu: "Что самое важное в отношениях?",
        questionEn: "What is most important in relationships?",
        options: [
          {
            id: "a",
            textUz: "Ishonch va vafodorlik",
            textRu: "Доверие и верность",
            textEn: "Trust and loyalty",
            points: 10,
          },
          {
            id: "b",
            textUz: "Sevgi va mehr",
            textRu: "Любовь и сострадание",
            textEn: "Love and compassion",
            points: 9,
          },
          { id: "c", textUz: "Kommunikatsiya", textRu: "Общение", textEn: "Communication", points: 8 },
          {
            id: "d",
            textUz: "Moliyaviy barqarorlik",
            textRu: "Финансовая стабильность",
            textEn: "Financial stability",
            points: 5,
          },
        ],
      },
      {
        id: "r2",
        questionUz: "Konfliktni qanday hal qilasiz?",
        questionRu: "Как вы решаете конфликты?",
        questionEn: "How do you resolve conflicts?",
        options: [
          {
            id: "a",
            textUz: "Ochiq suhbat qilaman",
            textRu: "Открыто разговариваю",
            textEn: "Open discussion",
            points: 10,
          },
          { id: "b", textUz: "Vaqt beraman oʻtishiga", textRu: "Даю время пройти", textEn: "Let time pass", points: 6 },
          { id: "c", textUz: "Boshqasi tomonida chiqaman", textRu: "Уходу я в сторону", textEn: "Withdraw", points: 3 },
          { id: "d", textUz: "Tuzumli qaror qilaman", textRu: "Ищу компромисс", textEn: "Seek compromise", points: 9 },
        ],
      },
      {
        id: "r3",
        questionUz: "Turmush oiladagi sizning rolingiz?",
        questionRu: "Какова ваша роль в браке?",
        questionEn: "What is your role in marriage?",
        options: [
          { id: "a", textUz: "Teng shariklar", textRu: "Равные партнеры", textEn: "Equal partners", points: 10 },
          { id: "b", textUz: "Bosh oʻzbekiston", textRu: "Лидер", textEn: "Leader", points: 7 },
          { id: "c", textUz: "Ushbu yoʻnalishi", textRu: "Подчиняюсь", textEn: "Follower", points: 5 },
          {
            id: "d",
            textUz: "Vaziyatga boʻg'liq",
            textRu: "Зависит от ситуации",
            textEn: "Situation-dependent",
            points: 8,
          },
        ],
      },
    ],
    resultCategories: [
      {
        id: "trust-focused",
        titleUz: "Ishonchga Asoslangan",
        titleRu: "Ориентированный на доверие",
        titleEn: "Trust-Focused",
        descriptionUz: "Siz ishonch va vafodorlikni eng qadriyat qilasiz.",
        descriptionRu: "Вы цените доверие и верность больше всего.",
        descriptionEn: "You value trust and loyalty above all.",
        minScore: 0,
        maxScore: 15,
      },
      {
        id: "communication-focused",
        titleUz: "Muloqotga Asoslangan",
        titleRu: "Ориентированный на общение",
        titleEn: "Communication-Focused",
        descriptionUz: "Siz muloqot va ochiqlikning eng muhim.",
        descriptionRu: "Вы считаете общение главным.",
        descriptionEn: "You consider communication most important.",
        minScore: 16,
        maxScore: 30,
      },
    ],
  },
]
