import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Portfolio | Creative Developer',
  description: 'A high-end scrollytelling personal portfolio showcasing creative development and digital experiences.',
  keywords: ['portfolio', 'creative developer', 'web design', 'frontend', 'Next.js', 'React'],
  openGraph: {
    title: 'Portfolio | Creative Developer',
    description: 'A high-end scrollytelling personal portfolio.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
