"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { booksData } from "@/data/books-data"
import { translations } from "@/lib/translations"
import Link from "next/link"
import { Star, Download } from "lucide-react"

export default function BooksPage() {
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const t = translations[language]

  const filteredBooks = booksData.filter((book) => {
    const title = book.title[language].toLowerCase()
    const author = book.author.toLowerCase()
    const matchesSearch = title.includes(searchTerm.toLowerCase()) || author.includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || book.category[language] === selectedCategory

    return matchesSearch && matchesCategory
  })

  const categories = Array.from(new Set(booksData.map((book) => book.category[language])))

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />

        <main className="flex-1">
          <section className="py-12 md:py-20 bg-gradient-to-r from-primary/10 to-accent/10">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {language === "uz" ? "Kitoblar Kutubxonasi" : language === "ru" ? "Библиотека Книг" : "Books Library"}
              </h1>
              <p className="text-lg text-muted-foreground">
                {language === "uz"
                  ? "Oila, nikoh va munosabatlar haqida barcha muhim kitoblarni bitta joyda toping"
                  : language === "ru"
                    ? "Найдите все важные книги об семье, браке и отношениях в одном месте"
                    : "Find all important books about family, marriage and relationships in one place"}
              </p>
            </div>
          </section>

          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1">
                  <Input
                    placeholder={
                      language === "uz"
                        ? "Kitob yoki muallif izlang..."
                        : language === "ru"
                          ? "Поиск книги или автора..."
                          : "Search book or author..."
                    }
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  onClick={() => setSelectedCategory(null)}
                >
                  {language === "uz" ? "Barchasi" : language === "ru" ? "Все" : "All"}
                </Button>
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    variant={selectedCategory === cat ? "default" : "outline"}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBooks.map((book) => (
                  <Card key={book.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <img
                        src={book.cover || "/placeholder.svg"}
                        alt={book.title[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-2">{book.title[language]}</CardTitle>
                      <CardDescription>{book.author}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">{book.description[language]}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span>{book.pages} sahifa</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-secondary text-secondary" />
                          <span>{book.rating}</span>
                          <span className="text-muted-foreground">({book.reviews})</span>
                        </div>
                      </div>
                      <Button className="w-full" asChild>
                        <Link href={book.pdfUrl}>
                          <Download className="w-4 h-4 mr-2" />
                          {language === "uz" ? "Yuklab olish" : language === "ru" ? "Скачать" : "Download"}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredBooks.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">
                    {language === "uz"
                      ? "Hech qanday kitob topilmadi"
                      : language === "ru"
                        ? "Книги не найдены"
                        : "No books found"}
                  </p>
                </div>
              )}
            </div>
          </section>
        </main>

        <Footer language={language} />
      </div>
    </div>
  )
}
