'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, Calendar, User, Tag, ShoppingCart, 
  Share2, Bookmark, BookOpen, Clock 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { BookCard } from '@/components/book-card'
import { getEntryBySlug, getRelatedEntries } from '@/lib/notion'
import { formatDate, categoriesList } from '@/lib/utils'
import { BookEntry } from '@/types'
import { cn } from '@/lib/utils'

export default function BlogPostPage() {
  const params = useParams()
  const slug = params.slug as string

  const [book, setBook] = useState<BookEntry | null>(null)
  const [relatedBooks, setRelatedBooks] = useState<BookEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadBook() {
      setLoading(true)
      const entry = await getEntryBySlug(slug)
      setBook(entry)
      
      if (entry) {
        const related = await getRelatedEntries(entry.id, entry.category, 3)
        setRelatedBooks(related)
      }
      
      setLoading(false)
    }
    loadBook()
  }, [slug])

  if (loading) {
    return (
      <div className="container py-12">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-32 bg-emerald-950/20 rounded" />
          <div className="aspect-[21/9] bg-emerald-950/20 rounded-xl" />
          <div className="space-y-4">
            <div className="h-10 w-3/4 bg-emerald-950/20 rounded" />
            <div className="h-6 w-1/2 bg-emerald-950/20 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="container py-20 text-center">
        <BookOpen className="h-20 w-20 text-emerald-500/30 mx-auto mb-6" />
        <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
          Entrada no encontrada
        </h1>
        <p className="text-muted-foreground mb-8">
          Lo sentimos, la entrada que buscas no existe o ha sido eliminada.
        </p>
        <Link href="/blog">
          <Button className="bg-emerald-600 hover:bg-emerald-500">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al blog
          </Button>
        </Link>
      </div>
    )
  }

  const categoryInfo = categoriesList.find(c => 
    c.slug === book.category.toLowerCase().replace(/\s+/g, '-')
  )

  return (
    <article className="min-h-screen">
      {/* Hero Section */}
      <section className="relative">
        {/* Background Image */}
        <div className="absolute inset-0 h-[60vh]">
          {book.coverImage ? (
            <Image
              src={book.coverImage}
              alt={book.title}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-emerald-950/50 to-emerald-900/30" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
        </div>

        {/* Content */}
        <div className="container relative z-10 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Back Link */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-emerald-400 transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al blog
            </Link>

            {/* Category Badge */}
            <div className="mb-4">
              <Link href={`/blog?categoria=${book.category.toLowerCase().replace(/\s+/g, '-')}`}>
                <Badge 
                  variant="outline" 
                  className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-950/30"
                >
                  {book.category}
                </Badge>
              </Link>
            </div>

            {/* Title */}
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 max-w-4xl">
              {book.title}
            </h1>

            {/* Author */}
            <p className="text-xl md:text-2xl text-emerald-400/80 mb-6">
              por {book.author}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(book.publishedDate)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {Math.ceil(book.content.length / 1000)} min de lectura
              </span>
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {book.author}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-12">
        <div className="grid lg:grid-cols-[1fr,320px] gap-12">
          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* My Book CTA */}
            {book.isMyBook && book.amazonLink && (
              <div className="mb-8 p-6 rounded-xl bg-gradient-to-r from-amber-950/30 to-amber-900/20 border border-amber-500/30">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif font-semibold text-foreground mb-1">
                      ¿Te interesa este libro?
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Adquiérelo ahora en Amazon y apoya directamente a la autora.
                    </p>
                  </div>
                  <a
                    href={book.amazonLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="bg-amber-600 hover:bg-amber-500 text-white whitespace-nowrap">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Comprar en Amazon
                    </Button>
                  </a>
                </div>
              </div>
            )}

            {/* Content */}
            <div 
              className={cn(
                "prose prose-invert prose-lg max-w-none",
                "prose-headings:font-serif prose-headings:text-foreground",
                "prose-p:text-muted-foreground prose-p:leading-relaxed",
                "prose-strong:text-foreground",
                "prose-a:text-emerald-400 prose-a:no-underline hover:prose-a:underline",
                "prose-blockquote:border-emerald-500/30 prose-blockquote:bg-emerald-950/10 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg",
                "prose-code:text-emerald-400 prose-code:bg-emerald-950/30 prose-code:px-1 prose-code:py-0.5 prose-code:rounded",
              )}
              dangerouslySetInnerHTML={{ __html: book.content.replace(/\n/g, '<br/>') }}
            />

            {/* Tags */}
            {book.tags.length > 0 && (
              <div className="mt-12">
                <h3 className="font-serif font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Tag className="h-5 w-5 text-emerald-400" />
                  Etiquetas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {book.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog?q=${encodeURIComponent(tag)}`}
                    >
                      <Badge
                        variant="secondary"
                        className="hover:bg-emerald-950/30 hover:text-emerald-400 transition-colors"
                      >
                        {tag}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Share */}
            <div className="mt-12 flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Compartir:</span>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg bg-card border border-border/50 hover:border-emerald-500/30 hover:text-emerald-400 transition-all">
                  <Share2 className="h-4 w-4" />
                </button>
                <button className="p-2 rounded-lg bg-card border border-border/50 hover:border-emerald-500/30 hover:text-emerald-400 transition-all">
                  <Bookmark className="h-4 w-4" />
                </button>
              </div>
            </div>

            <Separator className="my-12 bg-emerald-900/30" />

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Link href="/blog">
                <Button variant="outline" className="border-emerald-500/30">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Ver todas las entradas
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            {/* Book Cover */}
            <div className="p-6 rounded-xl bg-card border border-emerald-900/30">
              <h3 className="font-serif font-semibold text-foreground mb-4">
                Portada del libro
              </h3>
              <div className="relative aspect-[2/3] rounded-lg overflow-hidden">
                {book.coverImage ? (
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-emerald-950/30 flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-emerald-500/30" />
                  </div>
                )}
              </div>
              {book.isMyBook && book.amazonLink && (
                <a
                  href={book.amazonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full"
                >
                  <Button className="w-full bg-amber-600 hover:bg-amber-500 text-white">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Comprar en Amazon
                  </Button>
                </a>
              )}
            </div>

            {/* Related Books */}
            {relatedBooks.length > 0 && (
              <div className="p-6 rounded-xl bg-card border border-emerald-900/30">
                <h3 className="font-serif font-semibold text-foreground mb-4">
                  Entradas relacionadas
                </h3>
                <div className="space-y-4">
                  {relatedBooks.map((relatedBook) => (
                    <BookCard
                      key={relatedBook.id}
                      book={relatedBook}
                      variant="compact"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Categories */}
            <div className="p-6 rounded-xl bg-card border border-emerald-900/30">
              <h3 className="font-serif font-semibold text-foreground mb-4">
                Categorías
              </h3>
              <div className="flex flex-wrap gap-2">
                {categoriesList.slice(0, 8).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/blog?categoria=${cat.slug}`}
                  >
                    <Badge
                      variant="outline"
                      className={cn(
                        "border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-950/20",
                        categoryInfo?.id === cat.id && "bg-emerald-600 text-white border-emerald-600"
                      )}
                    >
                      {cat.name}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Related Books Section */}
      {relatedBooks.length > 0 && (
        <section className="container py-12 border-t border-emerald-900/30">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-8">
            También te puede <span className="text-gradient">interesar</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedBooks.map((relatedBook, index) => (
              <motion.div
                key={relatedBook.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <BookCard book={relatedBook} />
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
