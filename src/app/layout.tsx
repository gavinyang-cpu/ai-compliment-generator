import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Compliment Generator',
  description: 'Get AI-powered compliments for developers!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-orange-900 text-white">
        {children}
      </body>
    </html>
  )
}
