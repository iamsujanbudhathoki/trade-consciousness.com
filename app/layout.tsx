import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import ProgressBarProvider from "@/components/progress-bar"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" })

export const metadata: Metadata = {
  title: "William | India’s Synergistic Market Analyst & Founder of UMC",
  description: "William is India's Synergistic Market Analyst, a master of charts and pure market logic. He created the Unwritten Market Concept (UMC)—a proprietary fusion of raw psychology and unfiltered insight, shaping the next generation of professional traders.",
  keywords: ["William UMC", "Unwritten Market Concept", "Synergistic Market Analyst", "proprietary trading method", "live trading education", "trading psychology", "market analyst India"],
}
import { Toaster } from "sonner"
import { MobileBottomNav } from "@/components/mobile-bottom-nav"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ProgressBarProvider>
          {children}


          <MobileBottomNav />
          <Toaster position="top-center" richColors />
          <Analytics />
        </ProgressBarProvider>
      </body>
    </html>
  )
}
