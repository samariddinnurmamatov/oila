export const quizzesData = [
  {
    id: 1,
    title: {
      uz: "Nikohga Tayyormisiz?",
      ru: "Готовы ли вы к браку?",
      en: "Are You Ready for Marriage?",
    },
    description: {
      uz: "Nikohga psixologik va ruxiy tayyorligingizni tekshiring.",
      ru: "Проверьте вашу психологическую и духовную готовность к браку.",
      en: "Check your psychological and spiritual readiness for marriage.",
    },
    category: {
      uz: "Tayyorlik",
      ru: "Готовность",
      en: "Readiness",
    },
    duration: 10,
    questions: [
      {
        id: 1,
        text: {
          uz: "Nikohning maqsadi nima deb o'ylaysiz?",
          ru: "Что вы считаете целью брака?",
          en: "What do you think is the purpose of marriage?",
        },
        answers: [
          {
            text: {
              uz: "Dini farzalarni bajarish va oila yasash",
              ru: "Выполнять религиозные обязанности и создать семью",
              en: "Fulfill religious duties and create family",
            },
            score: 5,
          },
          {
            text: {
              uz: "Sevishgan insonni bilan murosala qilish",
              ru: "Жить с любимым человеком",
              en: "Live with loved one",
            },
            score: 4,
          },
          {
            text: {
              uz: "Shart bo'lgani uchun, hamma qiladi",
              ru: "Потому что так должно быть, все это делают",
              en: "Because it's required, everyone does it",
            },
            score: 2,
          },
        ],
      },
      {
        id: 2,
        text: {
          uz: "Munosabatlardagi qiyinchiliklarga qanday munosabat qilasiz?",
          ru: "Как вы относитесь к трудностям в отношениях?",
          en: "How do you approach difficulties in relationships?",
        },
        answers: [
          {
            text: {
              uz: "Sabr bilan hal qilishga o'ynaymiz",
              ru: "Пытаемся решить их терпеливо",
              en: "Try to solve them patiently",
            },
            score: 5,
          },
          {
            text: {
              uz: "Biraz qiyin bo'ladi, ammo hal qilish mumkin",
              ru: "Это будет немного сложно, но разрешимо",
              en: "It will be somewhat difficult, but solvable",
            },
            score: 4,
          },
          {
            text: {
              uz: "Qiyinchiliklari ko'rish xohlamaysiz",
              ru: "Не хотите видеть трудности",
              en: "Don't want to see difficulties",
            },
            score: 2,
          },
        ],
      },
      {
        id: 3,
        text: {
          uz: "Mal-mulk va moddiy ta'minot uchun nima deysiz?",
          ru: "Что вы говорите о деньгах и материальном обеспечении?",
          en: "What do you say about money and financial support?",
        },
        answers: [
          {
            text: {
              uz: "Halol ishlash va halol xarjlash muhim",
              ru: "Важно честно работать и честно тратить",
              en: "Important to work honestly and spend honestly",
            },
            score: 5,
          },
          {
            text: {
              uz: "Moddiy imkoniyatlar muhim, ammo bosh narsa emas",
              ru: "Финансы важны, но не главное",
              en: "Finances are important, but not main thing",
            },
            score: 4,
          },
          {
            text: {
              uz: "Faqat pul muhim, boshqasi muhim emas",
              ru: "Только деньги важны, все остальное не имеет значения",
              en: "Only money matters, nothing else",
            },
            score: 1,
          },
        ],
      },
    ],
    results: [
      {
        min: 0,
        max: 7,
        title: {
          uz: "Tayyorlik Yetarli Emas",
          ru: "Недостаточно готовы",
          en: "Not Ready",
        },
        description: {
          uz: "Siz nikohga hali ko'proq tayyorlash kerak. Ko'proq o'zini tanish, dini bilimni o'rgin va o'zingizni yanada yaxshi qiling.",
          ru: "Вам нужно еще лучше подготовиться к браку. Лучше узнайте себя, изучите религиозные знания и улучшайте себя.",
          en: "You need to prepare better for marriage. Know yourself better, study religious knowledge and improve yourself.",
        },
      },
      {
        min: 8,
        max: 12,
        title: {
          uz: "Qisman Tayyorsiz",
          ru: "Частично готовы",
          en: "Partially Ready",
        },
        description: {
          uz: "Siz nikohga qisman tayyor. Ba'zi masalalar bo'yicha ko'proq o'ylashingiz va tayyorlashingiz kerak.",
          ru: "Вы частично готовы к браку. Нужно еще подумать и подготовиться по некоторым вопросам.",
          en: "You are partially ready for marriage. Need to think more and prepare on some issues.",
        },
      },
      {
        min: 13,
        max: 15,
        title: {
          uz: "Nikohga Tayyor",
          ru: "Готовы к браку",
          en: "Ready for Marriage",
        },
        description: {
          uz: "Siz nikohga tayyor. Dini va ruxiy jihatdan tayyorsiz. Xudo'ni omad tilaymiz!",
          ru: "Вы готовы к браку. Вы духовно и психологически подготовлены. Удачи вам!",
          en: "You are ready for marriage. You are spiritually and psychologically prepared. Good luck!",
        },
      },
    ],
  },
  {
    id: 2,
    title: {
      uz: "Sizning Shaxsiyat Turi",
      ru: "Ваш тип личности",
      en: "Your Personality Type",
    },
    description: {
      uz: "Munosabatlardagi shaxsiyat turingizni aniqlang.",
      ru: "Определите ваш тип личности в отношениях.",
      en: "Determine your personality type in relationships.",
    },
    category: {
      uz: "Shaxsiyat",
      ru: "Личность",
      en: "Personality",
    },
    duration: 8,
    questions: [
      {
        id: 1,
        text: {
          uz: "Yangi vaziyatda qanday ruh holatingiz?",
          ru: "Каково ваше настроение в новых ситуациях?",
          en: "What is your mood in new situations?",
        },
        answers: [
          {
            text: {
              uz: "Buzilarchilik va qiziqish",
              ru: "Возбуждение и интерес",
              en: "Excitement and interest",
            },
            score: 1,
          },
          {
            text: {
              uz: "Ehtiyotlik va tekshirish",
              ru: "Осторожность и проверка",
              en: "Caution and checking",
            },
            score: 2,
          },
          {
            text: {
              uz: "Behuda qalqanchilik",
              ru: "Сомнение и беспокойство",
              en: "Doubt and worry",
            },
            score: 3,
          },
        ],
      },
      {
        id: 2,
        text: {
          uz: "Xato yoki e'tirozni eshitganda nima qilasiz?",
          ru: "Что вы делаете, услышав ошибку или критику?",
          en: "What do you do when hearing mistake or criticism?",
        },
        answers: [
          {
            text: {
              uz: "Darhol tushuntirish va savol berish",
              ru: "Сразу объяснить и спросить",
              en: "Immediately explain and ask",
            },
            score: 1,
          },
          {
            text: {
              uz: "Tinglash va o'ylash",
              ru: "Слушать и думать",
              en: "Listen and think",
            },
            score: 2,
          },
          {
            text: {
              uz: "Rencish va jidallash",
              ru: "Обидеться и спорить",
              en: "Get offended and argue",
            },
            score: 3,
          },
        ],
      },
    ],
    results: [
      {
        min: 0,
        max: 3,
        title: {
          uz: "Faol va Ochiq",
          ru: "Активный и открытый",
          en: "Active and Open",
        },
        description: {
          uz: "Siz faol va ochiq shaxs. Yangi ishlarga jur'at qilasiz.",
          ru: "Вы активный и открытый человек. Вы смелы в новых делах.",
          en: "You are active and open person. You are brave in new things.",
        },
      },
      {
        min: 4,
        max: 5,
        title: {
          uz: "Muvozanali va Oqilona",
          ru: "Сбалансированный и разумный",
          en: "Balanced and Wise",
        },
        description: {
          uz: "Siz muvozanali va oqilona qaror qilasiz.",
          ru: "Вы принимаете сбалансированные и разумные решения.",
          en: "You make balanced and wise decisions.",
        },
      },
      {
        min: 6,
        max: 6,
        title: {
          uz: "Ehtiyotli va Tadbirkor",
          ru: "Осторожный и предусмотрительный",
          en: "Cautious and Prudent",
        },
        description: {
          uz: "Siz ehtiyotli va tadbirkor. Hamma narsani yaxshi o'ylaysiz.",
          ru: "Вы осторожны и предусмотрительны. Хорошо обдумываете все.",
          en: "You are cautious and prudent. Think things through well.",
        },
      },
    ],
  },
]
