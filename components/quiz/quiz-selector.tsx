"use client"

import { ArrowRight } from "lucide-react"
import { quizzes } from "./quiz-data"

interface QuizSelectorProps {
  language: "uz" | "ru" | "en"
  onStartQuiz: (quizId: string) => void
}

const translations = {
  uz: {
    title: "Testlar va Viktorinalar",
    subtitle: "O'z-o'zingizni tushunish uchun barcha testlardan o'ting",
    questions: "Savol",
    start: "Boshlash",
  },
  ru: {
    title: "Тесты и викторины",
    subtitle: "Пройдите все тесты, чтобы лучше себя понять",
    questions: "Вопрос",
    start: "Начать",
  },
  en: {
    title: "Quizzes and Tests",
    subtitle: "Take all tests to better understand yourself",
    questions: "Questions",
    start: "Start",
  },
}

export default function QuizSelector({ language, onStartQuiz }: QuizSelectorProps) {
  const t = translations[language]

  const getTitle = (quiz: (typeof quizzes)[0]) => {
    if (language === "uz") return quiz.titleUz
    if (language === "ru") return quiz.titleRu
    return quiz.titleEn
  }

  const getDescription = (quiz: (typeof quizzes)[0]) => {
    if (language === "uz") return quiz.descriptionUz
    if (language === "ru") return quiz.descriptionRu
    return quiz.descriptionEn
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16 fade-in">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">{t.title}</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 fade-in">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-smooth group"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {getTitle(quiz)}
              </h2>
              <p className="text-muted-foreground">{getDescription(quiz)}</p>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                <span>
                  {quiz.questions.length} {t.questions}
                </span>
                <span>⏱ ~{Math.ceil(quiz.questions.length * 1.5)} min</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-primary to-secondary"></div>
              </div>
            </div>

            <button
              onClick={() => onStartQuiz(quiz.id)}
              className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-smooth flex items-center justify-center gap-2 group/btn"
            >
              {t.start}
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
