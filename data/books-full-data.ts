export interface Book {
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
  category: string
  pages: Array<{
    number: number
    content: {
      uz: string
      ru: string
      en: string
    }
  }>
  downloadUrl: string
  cover: string
  rating: number
  views: number
}

export const booksData: Book[] = [
  {
    id: "halol-juftlik",
    title: {
      uz: "Halol Juftlik Qo'llanmasi",
      ru: "Руководство по справедливому браку",
      en: "Guide to Ethical Marriage",
    },
    author: {
      uz: "Dr. Abdullayev Alisher",
      ru: "Dr. Abdullayev Alisher",
      en: "Dr. Abdullayev Alisher",
    },
    description: {
      uz: "Halol va mustahkam nikohni qurish bo'yicha to'liq qo'llanma. Munosabatlar, ishonch va muhabbat haqida.",
      ru: "Полное руководство по созданию справедливого и крепкого брака. О взаимоотношениях, доверии и любви.",
      en: "Complete guide to building an ethical and strong marriage. About relationships, trust and love.",
    },
    category: "Nikoh",
    pages: [
      {
        number: 1,
        content: {
          uz: "HALOL JUFTLIK QO'LLANMASI\n\nMuhabbat va Ishonch Asosi\n\nHalol nikoh faqat to'y kunu bilan boshlanmaydi, balki hayotning eng muhim investitsiyasi. Bu sahifa sizga halol juftlikni qurish, mustahkam asoslarni yaratish va kutublikni saqlashda yordam beradi.\n\nHalol nikohning birinchi qoidasi - to'g'ri niyat va ishonchdir.",
          ru: "РУКОВОДСТВО ПО СПРАВЕДЛИВОМУ БРАКУ\n\nОснова любви и доверия\n\nСправедливый брак начинается не только со свадьбы, но и с самого важного инвестирования в жизнь. Эта страница поможет вам построить справедливый брак, создать прочный фундамент и сохранить счастье.\n\nПервое правило справедливого брака - правильное намерение и доверие.",
          en: "GUIDE TO ETHICAL MARRIAGE\n\nFoundation of Love and Trust\n\nAn ethical marriage doesn't start with the wedding day alone, but with the most important investment in life. This page will help you build an ethical marriage, create a strong foundation, and preserve happiness.\n\nThe first rule of ethical marriage is right intention and trust.",
        },
      },
      {
        number: 2,
        content: {
          uz: "QISM 1: ER TANLASH\n\nO'ng er tanlash hayotning eng muhim qarorlaridan biridir. Faqat go'zallik va pul bilan tanlamang, balki xulq-atvor, dindorlik va mas'uliyatga e'tibor bering.\n\nEr tanlashda nazar qilish kerak:\n- Dindorlik va adab-akhloq\n- Mas'uliyat va ish tavakkali\n- Familiya qadriyatlari\n- Psixologik barqararligi",
          ru: "РАЗДЕЛ 1: ВЫБОР СУПРУГА\n\nПравильный выбор супруга - одно из самых важных решений в жизни. Не выбирайте только по красоте и деньгам, обратите внимание на характер, набожность и ответственность.\n\nПри выборе супруга следует обратить внимание на:\n- Набожность и мораль\n- Ответственность и трудолюбие\n- Семейные ценности\n- Психологическую стабильность",
          en: "SECTION 1: CHOOSING A SPOUSE\n\nChoosing the right spouse is one of the most important decisions in life. Don't choose based on appearance and money alone, pay attention to character, piety and responsibility.\n\nWhen choosing a spouse, pay attention to:\n- Piety and morality\n- Responsibility and diligence\n- Family values\n- Psychological stability",
        },
      },
      {
        number: 3,
        content: {
          uz: "QISM 2: OILA QURISH\n\nNikohdan keyin eng muhim ishlari oilani qurishdir. Oilada muhabbat, hurmat va vafa bo'lishi kerak.\n\nOila qurish qaidelari:\n1. Bir-biringizga hurmat qiling\n2. Muammolari birga hal qiling\n3. Tomosha bo'lgan maslahatlar eshitib qoling\n4. Vafani saqlang\n5. Bolalar tarbiyasiga ehtiyot qiling",
          ru: "РАЗДЕЛ 2: СОЗДАНИЕ СЕМЬИ\n\nПосле брака самое важное - это создание семьи. В семье должны быть любовь, уважение и верность.\n\nПравила создания семьи:\n1. Уважайте друг друга\n2. Решайте проблемы вместе\n3. Слушайте проверенные советы\n4. Сохраняйте верность\n5. Будьте осторожны в воспитании детей",
          en: "SECTION 2: BUILDING A FAMILY\n\nAfter marriage, the most important thing is building a family. A family should have love, respect and loyalty.\n\nRules for building a family:\n1. Respect each other\n2. Solve problems together\n3. Listen to proven advice\n4. Preserve loyalty\n5. Be careful in raising children",
        },
      },
      {
        number: 4,
        content: {
          uz: "QISM 3: MUNOSABATLARNI SAQLASH\n\nBaxtli nikoh oddiyligi bilan erishilmaydi. Shuning uchun har kuni ehtiyot bilan munosabatlarni saqlash zarur.\n\nMunosabatlarni saqlash uchun:\n- Kundalik muloqotni oqsilmang\n- Bir-biringizni tinglang\n- Kichik narsalarni kichik qoyib, katta qadriyatlarga e'tibor bering\n- Vaqti-vaqti bilan birga vaqt o'tkazing",
          ru: "РАЗДЕЛ 3: СОХРАНЕНИЕ ОТНОШЕНИЙ\n\nСчастливый брак не достигается легко. Поэтому необходимо ежедневно бережно сохранять отношения.\n\nДля сохранения отношений:\n- Не пренебрегайте ежедневным общением\n- Слушайте друг друга\n- Не зацикливайтесь на мелочах, обращайте внимание на большие ценности\n- Время от времени проводите время вместе",
          en: "SECTION 3: PRESERVING RELATIONSHIPS\n\nA happy marriage is not achieved easily. Therefore, it is necessary to carefully maintain relationships daily.\n\nTo preserve relationships:\n- Don't neglect daily communication\n- Listen to each other\n- Don't dwell on small things, focus on big values\n- Spend time together from time to time",
        },
      },
    ],
    downloadUrl: "/books/halol-juftlik.pdf",
    cover: "/book-covers/halol-juftlik.jpg",
    rating: 4.8,
    views: 1250,
  },
  {
    id: "baxtli-oila",
    title: {
      uz: "Baxtli Oila Sirri",
      ru: "Секрет счастливой семьи",
      en: "Secret of Happy Family",
    },
    author: {
      uz: "Prof. Fatima Xurramova",
      ru: "Prof. Fatima Xurramova",
      en: "Prof. Fatima Xurramova",
    },
    description: {
      uz: "Baxtli oila yaratishning buyuk sirlari va strategiyalari. Psixologik va diniy nuqtai nazar.",
      ru: "Великие секреты и стратегии создания счастливой семьи. Психологический и религиозный взгляд.",
      en: "Great secrets and strategies for creating a happy family. Psychological and religious perspective.",
    },
    category: "Oila",
    pages: [
      {
        number: 1,
        content: {
          uz: "BAXTLI OILA SIRRI\n\nOila - hayotning markazidir\n\nBaxtli oila faqat payt-paltasi yaxshi bo'lganidan iborat emas. Baxtli oila haqiqiy mehr, hurmat va vafaning birlashuvidir.\n\nBu kitob sizga oilangizni bundan ham baxtli qilishda yordam beradi.",
          ru: "СЕКРЕТ СЧАСТЛИВОЙ СЕМЬИ\n\nСемья - центр жизни\n\nСчастливая семья - это не просто хорошее финансовое положение. Счастливая семья - это единство подлинной любви, уважения и верности.\n\nЭта книга поможет вам сделать вашу семью еще более счастливой.",
          en: "SECRET OF HAPPY FAMILY\n\nFamily is the center of life\n\nA happy family is not just about financial security. A happy family is a unity of genuine love, respect and loyalty.\n\nThis book will help you make your family even happier.",
        },
      },
      {
        number: 2,
        content: {
          uz: "MUHABBAT - OILANING ASOSI\n\nMuhabbat faqat erka-xotinga emas, balki bolalarngiz, ota-onangiz va qo'shnilargizga ham bo'lishi kerak.\n\nMuhabbat:\n- Beadal bo'lishi kerak\n- Qiyin vaqtlarda ham saqlanishi kerak\n- Qo'rquv va xavfdan emas, balki samimiyatdan kelishi kerak\n- Har kuni yangilashishi kerak",
          ru: "ЛЮБОВЬ - ОСНОВА СЕМЬИ\n\nЛюбовь должна быть не только к супругу, но и к детям, родителям и соседям.\n\nЛюбовь:\n- Должна быть справедливой\n- Должна сохраняться и в трудные времена\n- Должна исходить из искренности, а не из страха\n- Должна ежедневно обновляться",
          en: "LOVE - THE BASIS OF FAMILY\n\nLove should be not only to your spouse, but also to your children, parents and neighbors.\n\nLove:\n- Should be fair\n- Should be preserved even in difficult times\n- Should come from sincerity, not fear\n- Should be renewed daily",
        },
      },
      {
        number: 3,
        content: {
          uz: "BOLALAR TARBIYASI\n\nBolalar oilaning kelajagidir. Ularni to'g'ri tarbiyalash - ona-otaning eng muhim mas'uliyati.\n\nBolalar tarbiyasida:\n- Do'st va maslahatchi bo'ling\n- Mistri va jazolovchiga emas, faqat ta'lim beruvchiga aylanishni choring\n- Din va adab-axloq o'rgiting\n- Sevgi va hurmatning muhitida o'stirishga harakat qiling",
          ru: "ВОСПИТАНИЕ ДЕТЕЙ\n\nДети - будущее семьи. Правильное воспитание детей - самая важная ответственность родителей.\n\nВ воспитании детей:\n- Будьте другом и советчиком\n- Старайтесь быть учителем, а не диктатором и карателем\n- Учите религии и морали\n- Стремитесь воспитывать в атмосфере любви и уважения",
          en: "RAISING CHILDREN\n\nChildren are the future of the family. Proper education of children is the most important responsibility of parents.\n\nIn raising children:\n- Be a friend and advisor\n- Try to be a teacher, not a dictator and punisher\n- Teach religion and morality\n- Strive to raise in an atmosphere of love and respect",
        },
      },
      {
        number: 4,
        content: {
          uz: "OILA MUNASABATLARI\n\nOila a'zolari o'rtasida kuchli munosabatlar bo'lishi zarur. Har bir a'zoni qadrlashtiring va ularning hissiyotiga e'tibor bering.\n\nOila munasabatlari o'tkaziladi:\n- Kundalik jismoniy aloqalar bilan\n- So'zlashuvlar va muloqot bilan\n- Birga vaqt o'tkazish bilan\n- O'zaro yordam va qo'llab-quvvatlash bilan",
          ru: "ОТНОШЕНИЯ В СЕМЬЕ\n\nМежду членами семьи должны быть крепкие отношения. Ценьте каждого члена и обращайте внимание на их чувства.\n\nОтношения в семье развиваются через:\n- Ежедневные физические контакты\n- Беседы и общение\n- Проведение времени вместе\n- Взаимную помощь и поддержку",
          en: "FAMILY RELATIONSHIPS\n\nThere should be strong relationships between family members. Value each member and pay attention to their feelings.\n\nFamily relationships develop through:\n- Daily physical contact\n- Conversations and communication\n- Spending time together\n- Mutual help and support",
        },
      },
    ],
    downloadUrl: "/books/baxtli-oila.pdf",
    cover: "/book-covers/baxtli-oila.jpg",
    rating: 4.9,
    views: 1850,
  },
  {
    id: "qiz-tanlash",
    title: {
      uz: "Qiz Tanlashning Asosan Qoidalari",
      ru: "Основные правила выбора невесты",
      en: "Main Rules for Choosing a Bride",
    },
    author: {
      uz: "Xoja Muhammad",
      ru: "Xoja Muhammad",
      en: "Xoja Muhammad",
    },
    description: {
      uz: "Qiz tanlashda e'tibor berish kerak bo'lgan eng muhim mezonlar. Islomiy maslahatlar va psixologik ko'rinish.",
      ru: "Самые важные критерии, на которые следует обратить внимание при выборе невесты. Исламские советы и психологический взгляд.",
      en: "The most important criteria to pay attention to when choosing a bride. Islamic advice and psychological perspective.",
    },
    category: "Nikoh",
    pages: [
      {
        number: 1,
        content: {
          uz: "QIZ TANLASHNING ASOSAN QOIDALARI\n\nQiz - oilaning nusxasi\n\nQiz tanlash erning hayotidagi eng muhim qarorlaridan biridir. To'g'ri qiz tanlagan erod - bu yaxshi turmush va baxtli oila demakdir.\n\nBu kitobda qiz tanlashda e'tibor berish kerak bo'lgan barcha muhim mezonlar yig'ilgan.",
          ru: "ОСНОВНЫЕ ПРАВИЛА ВЫБОРА НЕВЕСТЫ\n\nДевушка - основа семьи\n\nВыбор невесты - одно из самых важных решений в жизни молодого человека. Молодой человек, выбравший правильную невесту, - это хороший брак и счастливая семья.\n\nВ этой книге собраны все важные критерии, на которые следует обратить внимание при выборе невесты.",
          en: "MAIN RULES FOR CHOOSING A BRIDE\n\nA girl is the foundation of the family\n\nChoosing a bride is one of the most important decisions in a young man's life. A young man who chooses the right bride has a good marriage and a happy family.\n\nThis book contains all the important criteria to pay attention to when choosing a bride.",
        },
      },
      {
        number: 2,
        content: {
          uz: "QIZ TANLASHDA DINDORLIK\n\nDindorlik - bu eng birinchi mezon. Dindor qiz oila qurish uchun kuchli asosdir.\n\nDindor qizning xususiyatlari:\n- Namozni o'ytuvchi\n- Quron o'qiydigan\n- Xayoli pok va samimiy\n- Har kuni yaxshilikka iso\n- Ota-onasiga hurmatsiz",
          ru: "НАБОЖНОСТЬ ПРИ ВЫБОРЕ НЕВЕСТЫ\n\nНабожность - это первый критерий. Набожная девушка - это прочный фундамент для создания семьи.\n\nХарактеристики набожной девушки:\n- Совершает молитву\n- Читает Коран\n- Чистые помыслы и искренна\n- Каждый день стремится к добру\n- Уважает родителей",
          en: "PIETY IN CHOOSING A BRIDE\n\nPiety is the first criterion. A pious girl is a strong foundation for building a family.\n\nCharacteristics of a pious girl:\n- Performs prayer\n- Reads the Quran\n- Pure thoughts and sincere\n- Strives for good every day\n- Respects parents",
        },
      },
    ],
    downloadUrl: "/books/qiz-tanlash.pdf",
    cover: "/book-covers/qiz-tanlash.jpg",
    rating: 4.7,
    views: 980,
  },
  {
    id: "er-tanlash",
    title: {
      uz: "Er Tanlashning Muhim Mezonlari",
      ru: "Важные критерии выбора мужа",
      en: "Important Criteria for Choosing a Husband",
    },
    author: {
      uz: "Dr. Aisha Muhammad",
      ru: "Dr. Aisha Muhammad",
      en: "Dr. Aisha Muhammad",
    },
    description: {
      uz: "Qizlar uchun erga tanlashda e'tibor berish kerak bo'lgan mezonlar. Islomiy va psixologik maslahatlar.",
      ru: "Критерии выбора мужа для девушек. Исламские и психологические советы.",
      en: "Criteria for choosing a husband for girls. Islamic and psychological advice.",
    },
    category: "Nikoh",
    pages: [
      {
        number: 1,
        content: {
          uz: "ER TANLASHNING MUHIM MEZONLARI\n\nEr - oilaning bosh turmishah\n\nErning tanlanishi qizning hayoti uchun juda muhimdir. Eerni to'g'ri tanlagan qiz - bu baxtli nikoh va mustahkam oila demakdir.\n\nBu kitobda erga tanlashda qizlar e'tibor berishi kerak bo'lgan barcha muhim mezonlar keltirilgan.",
          ru: "ВАЖНЫЕ КРИТЕРИИ ВЫБОРА МУЖА\n\nМуж - глава семьи\n\nВыбор мужа очень важен для жизни девушки. Девушка, правильно выбравшая мужа, - это счастливый брак и крепкая семья.\n\nВ этой книге приведены все важные критерии, на которые девушкам следует обратить внимание при выборе мужа.",
          en: "IMPORTANT CRITERIA FOR CHOOSING A HUSBAND\n\nA man is the head of the family\n\nThe choice of husband is very important for a girl's life. A girl who has chosen the right husband has a happy marriage and a strong family.\n\nThis book contains all the important criteria that girls should pay attention to when choosing a husband.",
        },
      },
    ],
    downloadUrl: "/books/er-tanlash.pdf",
    cover: "/book-covers/er-tanlash.jpg",
    rating: 4.6,
    views: 750,
  },
]
