import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Live Shopping Platform',
  description: 'Live Shopping Platform - Test Technique',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
