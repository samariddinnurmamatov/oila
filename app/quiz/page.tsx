"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import QuizSelector from "@/components/quiz/quiz-selector"
import QuizInterface from "@/components/quiz/quiz-interface"
import QuizResults from "@/components/quiz/quiz-results"

type QuizState = "selector" | "quiz" | "results"

export default function QuizPage() {
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("uz")
  const [isDark, setIsDark] = useState(false)
  const [quizState, setQuizState] = useState<QuizState>("selector")
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null)
  const [quizResults, setQuizResults] = useState<any>(null)

  const handleStartQuiz = (quizId: string) => {
    setSelectedQuizId(quizId)
    setQuizState("quiz")
  }

  const handleQuizComplete = (results: any) => {
    setQuizResults(results)
    setQuizState("results")
  }

  const handleRetakeQuiz = () => {
    setQuizState("selector")
    setSelectedQuizId(null)
    setQuizResults(null)
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <Header language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />

        <main className="flex-1">
          {quizState === "selector" && <QuizSelector language={language} onStartQuiz={handleStartQuiz} />}
          {quizState === "quiz" && selectedQuizId && (
            <QuizInterface quizId={selectedQuizId} language={language} onComplete={handleQuizComplete} />
          )}
          {quizState === "results" && quizResults && (
            <QuizResults results={quizResults} language={language} onRetake={handleRetakeQuiz} />
          )}
        </main>

        <Footer language={language} />
      </div>
    </div>
  )
}
