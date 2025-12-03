"use client"

import { CheckCircle, AlertCircle, ArrowRight } from "lucide-react"

interface QuizResultsProps {
  results: any
  language: "uz" | "ru" | "en"
  onRetake: () => void
}

const translations = {
  uz: {
    congratulations: "Siz test tugattingiz!",
    yourScore: "Sizning ballingiz",
    recommendation: "Tavsiya",
    retake: "Qayta o'tish",
    viewMore: "Ko'proq o'qish",
  },
  ru: {
    congratulations: "Вы завершили тест!",
    yourScore: "Ваш результат",
    recommendation: "Рекомендация",
    retake: "Пройти заново",
    viewMore: "Читать далее",
  },
  en: {
    congratulations: "Quiz Completed!",
    yourScore: "Your Score",
    recommendation: "Recommendation",
    retake: "Retake",
    viewMore: "Learn More",
  },
}

export default function QuizResults({ results, language, onRetake }: QuizResultsProps) {
  const t = translations[language]
  const scorePercentage = Math.round((results.score / results.totalPossible) * 100)
  const resultTitle =
    language === "uz"
      ? results.resultCategory?.titleUz
      : language === "ru"
        ? results.resultCategory?.titleRu
        : results.resultCategory?.titleEn

  const resultDescription =
    language === "uz"
      ? results.resultCategory?.descriptionUz
      : language === "ru"
        ? results.resultCategory?.descriptionRu
        : results.resultCategory?.descriptionEn

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Result Card */}
      <div className="bg-card border border-border rounded-xl p-8 text-center mb-8 fade-in">
        <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />

        <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">{t.congratulations}</h1>

        <p className="text-muted-foreground text-lg mb-8">{results.quizTitle}</p>

        {/* Score Display */}
        <div className="mb-8">
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#e8e8e8" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#8FBF9F"
                strokeWidth="8"
                strokeDasharray={`${(scorePercentage / 100) * 283} 283`}
                style={{ transform: "rotate(-90deg)", transformOrigin: "50px 50px" }}
              />
              <text x="50" y="60" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#1e1e1e">
                {scorePercentage}%
              </text>
            </svg>
          </div>

          <p className="text-muted-foreground">
            {results.score} {language === "uz" ? "ball" : language === "ru" ? "баллов" : "points"}{" "}
            {language === "uz" ? "dan" : language === "ru" ? "из" : "of"} {results.totalPossible}
          </p>
        </div>

        {/* Result Category */}
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-serif font-bold text-primary mb-2">{resultTitle}</h2>
          <p className="text-foreground leading-relaxed">{resultDescription}</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4">
          <button
            onClick={onRetake}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-smooth flex items-center justify-center gap-2"
          >
            {t.retake}
            <ArrowRight className="w-4 h-4" />
          </button>

          <button className="px-8 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-smooth">
            {t.viewMore}
          </button>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-foreground mb-2">
              {language === "uz" ? "Maslahat" : language === "ru" ? "Совет" : "Tip"}
            </h3>
            <p className="text-muted-foreground">
              {language === "uz" &&
                "Sizning natijalaringizdan foydalalib, o'z-o'zingizni yaxshi tushunishga yordam beradigan maqolalarni o'qing."}
              {language === "ru" &&
                "Используйте эти результаты, чтобы лучше понять себя и прочитайте соответствующие статьи."}
              {language === "en" && "Use these results to better understand yourself and read relevant articles."}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
