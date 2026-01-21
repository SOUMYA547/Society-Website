import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Bruno_Ace } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { CustomCursor } from "@/components/CustomCursor"
import { AccessibilityControls } from "@/components/AccessibilityControls"
import { CyberChatbot } from "@/components/CyberChatbot"
import { ThreatCounter } from "@/components/ThreatCounter"
import { CyberTipOfDay } from "@/components/CyberTipOfDay"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const brunoAce = Bruno_Ace({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bruno-ace",
})

export const metadata: Metadata = {
  title: "Cyber Peace Corps - KIIT Chapter",
  description: "Safeguarding Your Digital Identity - Cyber Peace Corps KIIT Chapter",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${brunoAce.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CustomCursor />
          <div className="min-h-screen animated-bg">{children}</div>
          <AccessibilityControls />
          <CyberChatbot />
          <ThreatCounter />
          <CyberTipOfDay />
        </ThemeProvider>
      </body>
    </html>
  )
}
