"use client"

import { useState, useEffect } from "react"

export function useCarousel(itemCount: number, autoPlay = true) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!autoPlay) return

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % itemCount)
    }, 5000)

    return () => clearInterval(timer)
  }, [itemCount, autoPlay])

  const next = () => setCurrent((prev) => (prev + 1) % itemCount)
  const prev = () => setCurrent((prev) => (prev - 1 + itemCount) % itemCount)
  const goTo = (index: number) => setCurrent(index)

  return { current, next, prev, goTo }
}
