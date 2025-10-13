import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Mile Marker - Auto Maintenance",
  description: "Calendar application for small auto shops",
  generator: "v0.app",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <div className="flex h-screen overflow-hidden">
          <AppSidebar />
          <div className="flex flex-col flex-1 md:pl-64">
            <Suspense fallback={<div>Loading...</div>}>
              <AppHeader />
            </Suspense>
            <main className="flex-1 overflow-y-auto bg-background">{children}</main>
          </div>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
