import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Heavy Render - Coming Soon',
  description: 'Heavy Render - Coming in Late 2026',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
