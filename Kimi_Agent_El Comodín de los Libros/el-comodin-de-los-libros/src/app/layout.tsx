import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Playfair_Display, Inter } from 'next/font/google'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'El Comodín de los Libros | Mundos distintos al nuestro',
  description: 'Resúmenes, análisis y recomendaciones de literatura de todos los géneros. Un espacio donde los libros cobran vida y cada historia encuentra su lector.',
  keywords: ['libros', 'literatura', 'reseñas', 'novelas', 'ciencia ficción', 'fantasía', 'romance', 'AY_Escarlata'],
  authors: [{ name: 'AY_Escarlata' }],
  openGraph: {
    title: 'El Comodín de los Libros',
    description: 'Mundos distintos al nuestro - Resúmenes, análisis y recomendaciones de literatura',
    type: 'website',
    locale: 'es_ES',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-literary text-foreground font-sans antialiased">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
