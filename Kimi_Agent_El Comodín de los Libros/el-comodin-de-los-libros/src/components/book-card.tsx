'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingCart, BookOpen, Calendar, Tag } from 'lucide-react'
import { BookEntry } from '@/types'
import { cn, formatDate, truncate } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

interface BookCardProps {
  book: BookEntry
  variant?: 'default' | 'featured' | 'compact'
  className?: string
}

export function BookCard({ book, variant = 'default', className }: BookCardProps) {
  if (variant === 'compact') {
    return (
      <Link href={`/blog/${book.slug}`}>
        <motion.article
          whileHover={{ y: -4 }}
          className={cn(
            "group flex gap-4 p-3 rounded-xl bg-card border border-border/50",
            "hover:border-emerald-500/30 hover:bg-emerald-950/10 transition-all duration-300",
            className
          )}
        >
          <div className="relative w-20 h-28 flex-shrink-0 rounded-lg overflow-hidden">
            {book.coverImage ? (
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full bg-emerald-950/30 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-emerald-500/50" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-serif font-semibold text-foreground group-hover:text-emerald-400 transition-colors line-clamp-2">
              {book.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {book.author}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary" className="text-xs">
                {book.category}
              </Badge>
            </div>
          </div>
        </motion.article>
      </Link>
    )
  }

  if (variant === 'featured') {
    return (
      <Link href={`/blog/${book.slug}`}>
        <motion.article
          whileHover={{ y: -8 }}
          className={cn(
            "group relative overflow-hidden rounded-2xl bg-literary-card border border-emerald-900/30",
            "hover:border-emerald-500/40 transition-all duration-500",
            className
          )}
        >
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative aspect-[3/4] md:aspect-auto overflow-hidden">
              {book.coverImage ? (
                <Image
                  src={book.coverImage}
                  alt={book.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-950/50 to-emerald-900/30 flex items-center justify-center">
                  <BookOpen className="h-20 w-20 text-emerald-500/30" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent md:bg-gradient-to-r" />
              
              {/* My Book Badge */}
              {book.isMyBook && (
                <div className="absolute top-4 left-4">
                  <Badge className="bg-emerald-600 hover:bg-emerald-500 text-white">
                    <ShoppingCart className="h-3 w-3 mr-1" />
                    Disponible
                  </Badge>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline" className="border-emerald-500/30 text-emerald-400">
                  {book.category}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(book.publishedDate)}
                </span>
              </div>

              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground group-hover:text-emerald-400 transition-colors mb-2">
                {book.title}
              </h2>

              <p className="text-lg text-emerald-500/80 mb-4">
                por {book.author}
              </p>

              <p className="text-muted-foreground line-clamp-3 mb-6">
                {book.excerpt || truncate(book.content, 200)}
              </p>

              {/* Tags */}
              {book.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {book.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-full bg-emerald-950/30 text-emerald-400/80"
                    >
                      <Tag className="h-3 w-3 inline mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* CTA */}
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-medium group-hover:underline">
                  Leer resumen
                </span>
                {book.isMyBook && book.amazonLink && (
                  <a
                    href={book.amazonLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Comprar
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.article>
      </Link>
    )
  }

  // Default variant
  return (
    <Link href={`/blog/${book.slug}`}>
      <motion.article
        whileHover={{ y: -6 }}
        className={cn(
          "group relative overflow-hidden rounded-xl bg-literary-card border border-emerald-900/30",
          "hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-500",
          className
        )}
      >
        {/* Image */}
        <div className="relative aspect-[2/3] overflow-hidden">
          {book.coverImage ? (
            <Image
              src={book.coverImage}
              alt={book.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-emerald-950/50 to-emerald-900/30 flex items-center justify-center">
              <BookOpen className="h-16 w-16 text-emerald-500/30" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          
          {/* My Book Badge */}
          {book.isMyBook && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs">
                <ShoppingCart className="h-3 w-3 mr-1" />
                Mi libro
              </Badge>
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="text-xs bg-background/80 backdrop-blur-sm">
              {book.category}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-serif font-semibold text-foreground group-hover:text-emerald-400 transition-colors line-clamp-2 mb-1">
            {book.title}
          </h3>
          <p className="text-sm text-emerald-500/80 mb-2">
            {book.author}
          </p>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
            {book.excerpt || truncate(book.content, 100)}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {formatDate(book.publishedDate)}
            </span>
            {book.isMyBook && book.amazonLink && (
              <a
                href={book.amazonLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium rounded-md transition-colors"
              >
                <ShoppingCart className="h-3 w-3" />
                Comprar
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </Link>
  )
}
