import type { ReactNode } from "react"

interface SEOMetaProps {
  title: string
  description: string
  keywords?: string
  children?: ReactNode
}

export default function SEOMeta({ title, description, keywords }: SEOMetaProps) {
  return (
    <>
      <title>{title} | Baxtiyor Oila</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
    </>
  )
}
