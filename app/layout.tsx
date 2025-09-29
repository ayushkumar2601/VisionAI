import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import ScrollToTop from "@/components/scroll-to-top"
import FloatingChatbot from "@/components/floating-chatbot"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "EyeCare AI - Advanced Eye Disease Detection",
  description: "AI-powered eye disease detection and comprehensive eye health education platform",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased scroll-to-top`}>
      <body className="page-transition">
        <ScrollToTop />
        {children}
        <FloatingChatbot />
      </body>
    </html>
  )
}
