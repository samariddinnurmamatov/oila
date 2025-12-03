"use client"

import { Download, BookOpen } from "lucide-react"

interface FeaturedBooksProps {
  language: "uz" | "ru" | "en"
}

const translations = {
  uz: {
    title: "Oily Qo'llanmalar",
    subtitle: "Baxtli oila qurishda yordam beradigan kitoblar",
    readMore: "O'qish",
    download: "Yuklab olish",
    book1: "Halol Juftlik Qo'llanmasi",
    book2: "Oila Psixologiyasi",
    book3: "Er va Xotin: Rol va Mas'uliyatlar",
    author: "Muallif",
  },
  ru: {
    title: "Семейные руководства",
    subtitle: "Книги, которые помогут построить счастливую семью",
    readMore: "Читать",
    download: "Скачать",
    book1: "Руководство справедливого брака",
    book2: "Семейная психология",
    book3: "Муж и жена: Роли и ответственность",
    author: "Автор",
  },
  en: {
    title: "Family Guides",
    subtitle: "Books to help build a happy family",
    readMore: "Read",
    download: "Download",
    book1: "Ethical Marriage Guide",
    book2: "Family Psychology",
    book3: "Husband and Wife: Roles & Responsibilities",
    author: "Author",
  },
}

const books = [
  { titleKey: "book1", pages: 156, rating: 4.8 },
  { titleKey: "book2", pages: 203, rating: 4.9 },
  { titleKey: "book3", pages: 178, rating: 4.7 },
]

export default function FeaturedBooks({ language }: FeaturedBooksProps) {
  const t = translations[language]

  return (
    <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 fade-in">
          {books.map((book, idx) => (
            <div
              key={idx}
              className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-smooth border border-border group"
            >
              {/* Book Cover */}
              <div className="h-48 bg-gradient-to-br from-primary to-secondary p-6 flex items-end text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <BookOpen className="w-12 h-12 mb-2" />
                </div>
              </div>

              {/* Book Info */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {t[book.titleKey as keyof typeof t]}
                </h3>

                <div className="flex justify-between text-sm text-muted-foreground mb-4">
                  <span>{book.pages} sahifa</span>
                  <span>⭐ {book.rating}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg transition-smooth font-medium text-sm">
                    {t.readMore}
                  </button>
                  <button className="flex-1 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-smooth font-medium text-sm flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    {t.download}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
