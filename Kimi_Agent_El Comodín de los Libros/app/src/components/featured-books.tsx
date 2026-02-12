'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { BookCard } from './book-card'
import { Button } from '@/components/ui/button'
import { getAllEntries } from '@/lib/notion'
import { useEffect, useState } from 'react'
import { BookEntry } from '@/types'

export function FeaturedBooks() {
  const [books, setBooks] = useState<BookEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadBooks() {
      const entries = await getAllEntries()
      setBooks(entries.slice(0, 6))
      setLoading(false)
    }
    loadBooks()
  }, [])

  return (
    <section className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-emerald-950/5 to-background" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              <span className="text-sm text-emerald-400 font-medium">Descubre</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Últimas <span className="text-gradient">Entradas</span>
            </h2>
            <p className="text-muted-foreground mt-2 max-w-lg">
              Explora nuestras reseñas más recientes y encuentra tu próxima lectura perfecta.
            </p>
          </div>
          <Link href="/blog">
            <Button variant="outline" className="border-emerald-500/30 hover:bg-emerald-950/30 group">
              Ver todas
              <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>

        {/* Books Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[2/3] rounded-xl bg-emerald-950/20 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <BookCard book={book} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Featured Book */}
        {!loading && books.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <BookCard book={books[0]} variant="featured" />
          </motion.div>
        )}
      </div>
    </section>
  )
}
