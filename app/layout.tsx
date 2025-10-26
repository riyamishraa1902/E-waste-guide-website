import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navbar } from "@/components/site/navbar"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "E‑Waste Guide | Learn • Reuse • Recycle",
  description:
    "A comprehensive e‑waste guide: hazards, recycling, certified pickups, and DIY reuse resources. Built with HTML/CSS/JS.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navbar />
          <main className="container mx-auto px-4 py-6">{children}</main>
          <footer className="mt-10 border-t">
            <div className="container mx-auto px-4 py-6 grid md:grid-cols-3 gap-6">
              
            
            </div>
          </footer>
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
