import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RAYHAN MODS — Game Modding, Shaders & Android Customization',
  description: 'Portofolio pribadi Rayhan Mods — showcase mod Android, GTA SA, shader Minecraft, dan tema launcher.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rayhan',
    alternateName: 'Rayhan Mods',
    jobTitle: 'Game Modder & Android Developer',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://rayhan.dev'
  }

  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-bg text-ink antialiased min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
