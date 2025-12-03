export interface Audiobook {
  id: string
  titleUz: string
  titleRu: string
  titleEn: string
  descriptionUz: string
  descriptionRu: string
  descriptionEn: string
  author: string
  narrator: string
  duration: string
  episodes: number
  category: "marriage" | "family" | "psychology" | "parenting"
  image: string
  rating: number
  plays: number
  featured: boolean
  audioUrl: string
}

export const audiobooks: Audiobook[] = [
  {
    id: "halol-nikoh-7-principles",
    titleUz: "Halol Nikohning 7 Qoidasi",
    titleRu: "Семь принципов справедливого брака",
    titleEn: "Seven Principles of Ethical Marriage",
    descriptionUz: "Baxtli va baraka bilan nikoh qurish uchun asosiy qoidalar",
    descriptionRu: "Основные принципы построения счастливого и благословенного брака",
    descriptionEn: "Fundamental principles of building a happy and blessed marriage",
    author: "Dr. Fatima Al-Ansari",
    narrator: "Zainab Mohammed",
    duration: "2:45:30",
    episodes: 7,
    category: "marriage",
    image: "/placeholder.svg?key=audio1",
    rating: 4.9,
    plays: 3421,
    featured: true,
    audioUrl: "/audio/halol-nikoh-7-principles.mp3",
  },
  {
    id: "oila-psixologiyasi-basics",
    titleUz: "Oila Psixologiyasining Asoslari",
    titleRu: "Основы семейной психологии",
    titleEn: "Fundamentals of Family Psychology",
    descriptionUz: "Oila a'zolari orasidagi munosabatlarni tushunish va rivojlantirish",
    descriptionRu: "Понимание и развитие отношений между членами семьи",
    descriptionEn: "Understanding and developing relationships between family members",
    author: "Prof. Dr. Ibrahim Hassan",
    narrator: "Omar Al-Rashid",
    duration: "3:12:45",
    episodes: 8,
    category: "psychology",
    image: "/placeholder.svg?key=audio2",
    rating: 4.8,
    plays: 2876,
    featured: true,
    audioUrl: "/audio/oila-psixologiyasi-basics.mp3",
  },
  {
    id: "farzand-tarbiya-guide",
    titleUz: "Farzand Tarbiyasi: Murakkab Masalalar",
    titleRu: "Воспитание детей: Сложные вопросы",
    titleEn: "Child Rearing: Challenging Issues",
    descriptionUz: "Farzandlarni to'g'ri tarbiya qilishning amaliy usullari",
    descriptionRu: "Практические методы правильного воспитания детей",
    descriptionEn: "Practical methods of proper child rearing",
    author: "Zainab Al-Rashid",
    narrator: "Leila Hassan",
    duration: "2:58:15",
    episodes: 6,
    category: "parenting",
    image: "/placeholder.svg?key=audio3",
    rating: 4.7,
    plays: 2543,
    featured: false,
    audioUrl: "/audio/farzand-tarbiya-guide.mp3",
  },
  {
    id: "munosabatlar-foundations",
    titleUz: "Munosabatlardagi Baraka",
    titleRu: "Благословение в отношениях",
    titleEn: "Blessings in Relationships",
    descriptionUz: "Samarali munosabatlar qurishning sirlari",
    descriptionRu: "Секреты построения эффективных отношений",
    descriptionEn: "Secrets of building effective relationships",
    author: "Dr. Omar Al-Balushi",
    narrator: "Amira Saudi",
    duration: "2:34:20",
    episodes: 5,
    category: "relationships",
    image: "/placeholder.svg?key=audio4",
    rating: 4.9,
    plays: 3156,
    featured: true,
    audioUrl: "/audio/munosabatlar-foundations.mp3",
  },
  {
    id: "oila-moliya-management",
    titleUz: "Oila Moliyasini Boshqarish",
    titleRu: "Управление семейными финансами",
    titleEn: "Family Finance Management",
    descriptionUz: "Oila byudjeti va mol-mulk boshqaruvining amaliy yo'lollari",
    descriptionRu: "Практические способы управления семейным бюджетом и имуществом",
    descriptionEn: "Practical ways to manage family budget and assets",
    author: "Khaled Al-Mansouri",
    narrator: "Hassan Al-Qadi",
    duration: "2:18:40",
    episodes: 4,
    category: "family",
    image: "/placeholder.svg?key=audio5",
    rating: 4.6,
    plays: 1834,
    featured: false,
    audioUrl: "/audio/oila-moliya-management.mp3",
  },
  {
    id: "muhabbat-vafodorlik",
    titleUz: "Muhabbat va Vafodorlikning Sirlari",
    titleRu: "Секреты любви и верности",
    titleEn: "Secrets of Love and Loyalty",
    descriptionUz: "Doimiy muhabbat va ishonchni mustahkamlash yo'llari",
    descriptionRu: "Способы укрепления постоянной любви и доверия",
    descriptionEn: "Ways to strengthen lasting love and trust",
    author: "Aisha Mohammed",
    narrator: "Fatima Al-Ansari",
    duration: "2:42:50",
    episodes: 7,
    category: "marriage",
    image: "/placeholder.svg?key=audio6",
    rating: 4.8,
    plays: 2701,
    featured: false,
    audioUrl: "/audio/muhabbat-vafodorlik.mp3",
  },
]
