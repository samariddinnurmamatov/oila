"use client"

import { useState, useMemo } from "react"
import { quizzes } from "./quiz-data"

interface QuizInterfaceProps {
  quizId: string
  language: "uz" | "ru" | "en"
  onComplete: (results: any) => void
}

const translations = {
  uz: {
    question: "Savol",
    of: "dan",
    next: "Keyingi",
    submit: "Tayyo'r",
    progress: "Oʻtgan",
  },
  ru: {
    question: "Вопрос",
    of: "из",
    next: "Далее",
    submit: "Готово",
    progress: "Пройдено",
  },
  en: {
    question: "Question",
    of: "of",
    next: "Next",
    submit: "Finish",
    progress: "Progress",
  },
}

export default function QuizInterface({ quizId, language, onComplete }: QuizInterfaceProps) {
  const quiz = useMemo(() => quizzes.find((q) => q.id === quizId), [quizId])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const t = translations[language]

  if (!quiz) return null

  const question = quiz.questions[currentQuestion]
  const selectedAnswer = answers[question.id]
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100

  const getQuestionText = () => {
    if (language === "uz") return question.questionUz
    if (language === "ru") return question.questionRu
    return question.questionEn
  }

  const getOptionText = (option: (typeof question.options)[0]) => {
    if (language === "uz") return option.textUz
    if (language === "ru") return option.textRu
    return option.textEn
  }

  const handleSelectAnswer = (optionId: string, points: number) => {
    setAnswers({ ...answers, [question.id]: points })
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handleSubmit = () => {
    const totalScore = Object.values(answers).reduce((a, b) => a + b, 0)
    const resultCategory = quiz.resultCategories.find((cat) => totalScore >= cat.minScore && totalScore <= cat.maxScore)

    onComplete({
      quizId,
      score: totalScore,
      totalPossible: quiz.questions.length * 10,
      resultCategory,
      answers,
      quizTitle: language === "uz" ? quiz.titleUz : language === "ru" ? quiz.titleRu : quiz.titleEn,
    })
  }

  const isLastQuestion = currentQuestion === quiz.questions.length - 1
  const canContinue = selectedAnswer !== undefined

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8 fade-in">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-serif font-bold text-foreground">
            {language === "uz" && quiz.titleUz}
            {language === "ru" && quiz.titleRu}
            {language === "en" && quiz.titleEn}
          </h1>
          <span className="text-muted-foreground">
            {currentQuestion + 1} {t.of} {quiz.questions.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-card border border-border rounded-xl p-8 mb-8 fade-in">
        <h2 className="text-2xl font-semibold text-foreground mb-6">{getQuestionText()}</h2>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSelectAnswer(option.id, option.points)}
              className={`w-full p-4 rounded-lg border-2 transition-smooth text-left font-medium ${
                selectedAnswer === option.points
                  ? "bg-primary/20 border-primary text-foreground"
                  : "bg-muted border-border text-muted-foreground hover:border-primary hover:bg-primary/10"
              }`}
            >
              {getOptionText(option)}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-4">
        {currentQuestion > 0 && (
          <button
            onClick={() => setCurrentQuestion(currentQuestion - 1)}
            className="px-8 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-smooth flex-1"
          >
            {language === "uz" ? "Orqaga" : language === "ru" ? "Назад" : "Back"}
          </button>
        )}
        <button
          onClick={isLastQuestion ? handleSubmit : handleNext}
          disabled={!canContinue}
          className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-smooth flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLastQuestion ? t.submit : t.next}
        </button>
      </div>
    </div>
  )
}
