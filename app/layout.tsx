import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CCTV Footage - Standoff',
  description: 'Security camera footage of a tense encounter',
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
