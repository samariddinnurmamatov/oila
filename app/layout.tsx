import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Baxtiyor Oila - Halol Juftlik va Baxtli Oila",
  description:
    "Oila, halol nikoh, baxtli munosabatlar, yoshlarga foydali maslahatlar. Семья, справедливый брак, совет. Family, ethical marriage, advice.",
  generator: "v0.app",
  keywords: "oila, halol nikoh, baxtli juftlik, семья, справедливый брак, family, marriage, relationships",
  alternates: {
    languages: {
      uz: "https://baxtiyor-oila.com/uz",
      ru: "https://baxtiyor-oila.com/ru",
      en: "https://baxtiyor-oila.com/en",
    },
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <link rel="alternate" hrefLang="uz" href="https://baxtiyor-oila.com/uz" />
        <link rel="alternate" hrefLang="ru" href="https://baxtiyor-oila.com/ru" />
        <link rel="alternate" hrefLang="en" href="https://baxtiyor-oila.com/en" />
      </head>
      <body className={`font-sans antialiased`}>
        <div className="flex flex-col min-h-screen">{children}</div>
        <Analytics />
      </body>
    </html>
  )
}
