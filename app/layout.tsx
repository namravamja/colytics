import type React from "react"
import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

export const metadata: Metadata = {
  title: "Colytics AI — AI Citation Intelligence Platform | AI Search Visibility",
  description:
    "Colytics AI shows SEO teams why their brand is not being cited in AI answers from ChatGPT, Gemini, and Perplexity — and exactly what to fix. Claim early access.",
  keywords: "AI search visibility, AI citation tracking, AEO tool, answer engine optimization, GEO platform, LLM visibility, AI SEO",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
