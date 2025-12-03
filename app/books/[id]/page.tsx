"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import BookReader from "@/components/book-reader"
import { booksData } from "@/data/books-full-data"
import { useParams } from "next/navigation"

export default function BookPage() {
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)
  const params = useParams()
  const bookId = params.id as string

  const book = booksData.find((b) => b.id === bookId)

  if (!book) {
    return (
      <div className={isDark ? "dark" : ""}>
        <div className="bg-background text-foreground min-h-screen flex flex-col">
          <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
          <main className="flex-1 flex items-center justify-center">
            <p className="text-xl text-muted-foreground">
              {language === "uz" ? "Kitob topilmadi" : language === "ru" ? "Книга не найдена" : "Book not found"}
            </p>
          </main>
          <Footer language={language} />
        </div>
      </div>
    )
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />

        <main className="flex-1">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <BookReader
              pages={book.pages}
              title={book.title[language]}
              author={book.author[language]}
              language={language}
            />

            {/* About Book */}
            <div className="mt-12 bg-card border border-border rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-4">
                {language === "uz" ? "Kitob haqida" : language === "ru" ? "О книге" : "About Book"}
              </h2>
              <p className="text-foreground/80 mb-4">{book.description[language]}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-muted-foreground text-sm">
                    {language === "uz" ? "Betlar" : language === "ru" ? "Страницы" : "Pages"}
                  </p>
                  <p className="text-xl font-bold">{book.pages.length}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-muted-foreground text-sm">
                    {language === "uz" ? "Reyting" : language === "ru" ? "Рейтинг" : "Rating"}
                  </p>
                  <p className="text-xl font-bold">⭐ {book.rating}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-muted-foreground text-sm">
                    {language === "uz" ? "Ko'rildi" : language === "ru" ? "Просмотры" : "Views"}
                  </p>
                  <p className="text-xl font-bold">{book.views.toLocaleString()}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-muted-foreground text-sm">
                    {language === "uz" ? "Kategoriya" : language === "ru" ? "Категория" : "Category"}
                  </p>
                  <p className="text-xl font-bold">{book.category}</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer language={language} />
      </div>
    </div>
  )
}
