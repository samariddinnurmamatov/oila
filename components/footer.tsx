"use client"

import Link from "next/link"
import { Heart } from "lucide-react"

interface FooterProps {
  language: "uz" | "ru" | "en"
}

const translations = {
  uz: {
    about: "Biz haqida",
    contact: "Aloqa",
    privacy: "Maxfiylik siyosati",
    terms: "Shartlar",
    copyright: "Barcha huquqlar himoyalangan",
    follow: "Bizni kuzatib boring",
  },
  ru: {
    about: "О нас",
    contact: "Контакты",
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    copyright: "Все права защищены",
    follow: "Следите за нами",
  },
  en: {
    about: "About",
    contact: "Contact",
    privacy: "Privacy Policy",
    terms: "Terms",
    copyright: "All rights reserved",
    follow: "Follow us",
  },
}

export default function Footer({ language }: FooterProps) {
  const t = translations[language]
  const year = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-6 h-6 text-primary" />
              <span className="font-serif text-lg font-bold text-primary">Baxtiyor Oila</span>
            </div>
            <p className="text-muted-foreground text-sm">Baxtli oila va halol juftlik uchun kontent platformasi</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t.about}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  {t.about}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  {t.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  {t.privacy}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  {t.terms}
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t.follow}</h4>
            <div className="flex gap-3">
              {["Instagram", "Telegram", "YouTube"].map((platform) => (
                <button
                  key={platform}
                  className="w-10 h-10 bg-muted rounded-lg hover:bg-primary hover:text-primary-foreground transition-smooth flex items-center justify-center font-semibold text-sm"
                >
                  {platform.charAt(0)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-8">
          <p className="text-center text-muted-foreground text-sm">
            © {year} Baxtiyor Oila. {t.copyright}.
          </p>
        </div>
      </div>
    </footer>
  )
}
