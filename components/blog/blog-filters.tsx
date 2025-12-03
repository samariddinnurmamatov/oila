"use client"

import { Search } from "lucide-react"

interface BlogFiltersProps {
  language: "uz" | "ru" | "en"
  searchQuery: string
  setSearchQuery: (query: string) => void
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  sortBy: string
  setSortBy: (sort: string) => void
}

const translations = {
  uz: {
    search: "Qidirish...",
    category: "Bo'lim",
    sort: "Tartibi",
    all: "Barchasi",
    marriage: "Nikoh",
    family: "Oila",
    parenting: "Tarbiya",
    relationships: "Munosabatlar",
    psychology: "Psixologiya",
    newest: "Yangi",
    popular: "Mashhur",
    mostRead: "Ko'p o'qilgan",
  },
  ru: {
    search: "Поиск...",
    category: "Категория",
    sort: "Сортировка",
    all: "Все",
    marriage: "Брак",
    family: "Семья",
    parenting: "Воспитание",
    relationships: "Отношения",
    psychology: "Психология",
    newest: "Новые",
    popular: "Популярные",
    mostRead: "Наиболее читаемые",
  },
  en: {
    search: "Search...",
    category: "Category",
    sort: "Sort by",
    all: "All",
    marriage: "Marriage",
    family: "Family",
    parenting: "Parenting",
    relationships: "Relationships",
    psychology: "Psychology",
    newest: "Newest",
    popular: "Popular",
    mostRead: "Most Read",
  },
}

export default function BlogFilters({
  language,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
}: BlogFiltersProps) {
  const t = translations[language]

  const categories = [
    { value: "all", label: t.all },
    { value: "marriage", label: t.marriage },
    { value: "family", label: t.family },
    { value: "parenting", label: t.parenting },
    { value: "relationships", label: t.relationships },
    { value: "psychology", label: t.psychology },
  ]

  const sortOptions = [
    { value: "newest", label: t.newest },
    { value: "popular", label: t.popular },
    { value: "mostRead", label: t.mostRead },
  ]

  return (
    <div className="mb-12 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder={t.search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
          />
        </div>

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground cursor-pointer"
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground cursor-pointer"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
