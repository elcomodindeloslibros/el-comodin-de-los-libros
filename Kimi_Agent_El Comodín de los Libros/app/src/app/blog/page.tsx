'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Search, Filter, Grid3X3, List, X, BookOpen } from 'lucide-react'
import { BookCard } from '@/components/book-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { getAllEntries, searchEntries, getEntriesByCategory } from '@/lib/notion'
import { categoriesList } from '@/lib/utils'
import { BookEntry } from '@/types'
import { cn } from '@/lib/utils'

function BlogContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const initialCategory = searchParams.get('categoria') || ''

  const [books, setBooks] = useState<BookEntry[]>([])
  const [filteredBooks, setFilteredBooks] = useState<BookEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    async function loadBooks() {
      setLoading(true)
      let entries: BookEntry[]
      
      if (initialQuery) {
        entries = await searchEntries(initialQuery)
      } else if (initialCategory) {
        entries = await getEntriesByCategory(initialCategory)
      } else {
        entries = await getAllEntries()
      }
      
      setBooks(entries)
      setFilteredBooks(entries)
      setLoading(false)
    }
    loadBooks()
  }, [initialQuery, initialCategory])

  useEffect(() => {
    let result = [...books]
    
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase()
      result = result.filter(book =>
        book.title.toLowerCase().includes(lowerQuery) ||
        book.author.toLowerCase().includes(lowerQuery) ||
        book.content.toLowerCase().includes(lowerQuery) ||
        book.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      )
    }
    
    if (selectedCategory) {
      result = result.filter(book => 
        book.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory
      )
    }
    
    setFilteredBooks(result)
  }, [searchQuery, selectedCategory, books])

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('')
  }

  const activeFiltersCount = (searchQuery ? 1 : 0) + (selectedCategory ? 1 : 0)

  return (
    <div className="container py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-5 w-5 text-emerald-400" />
          <span className="text-sm text-emerald-400 font-medium">Blog</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
          Todas las <span className="text-gradient">Entradas</span>
        </h1>
        <p className="text-muted-foreground">
          Explora nuestras reseñas, análisis y recomendaciones literarias.
        </p>
      </motion.div>

      {/* Search and Filters Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar libros, autores, géneros..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-card border-emerald-500/30 focus:border-emerald-500/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-emerald-950/30"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "h-12 px-4 border-emerald-500/30",
              showFilters && "bg-emerald-950/30 border-emerald-500/50"
            )}
          >
            <Filter className="h-5 w-5 mr-2" />
            Filtros
            {activeFiltersCount > 0 && (
              <Badge className="ml-2 bg-emerald-600 text-white">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-card border border-emerald-500/30">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-md transition-all",
                viewMode === 'grid' ? "bg-emerald-600 text-white" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Grid3X3 className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2 rounded-md transition-all",
                viewMode === 'list' ? "bg-emerald-600 text-white" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-4 p-4 rounded-xl bg-card border border-emerald-500/20"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-foreground">Categorías</span>
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory('')}
                  className="text-sm text-emerald-400 hover:text-emerald-300"
                >
                  Limpiar
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {categoriesList.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(selectedCategory === cat.slug ? '' : cat.slug)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm transition-all",
                    selectedCategory === cat.slug
                      ? "bg-emerald-600 text-white"
                      : "bg-emerald-950/30 text-muted-foreground hover:text-foreground hover:bg-emerald-950/50"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="flex items-center gap-2 mt-4">
            <span className="text-sm text-muted-foreground">Filtros activos:</span>
            {searchQuery && (
              <Badge variant="secondary" className="gap-1">
                Búsqueda: {searchQuery}
                <button onClick={() => setSearchQuery('')}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {selectedCategory && (
              <Badge variant="secondary" className="gap-1">
                {categoriesList.find(c => c.slug === selectedCategory)?.name}
                <button onClick={() => setSelectedCategory('')}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            <button
              onClick={clearFilters}
              className="text-sm text-emerald-400 hover:text-emerald-300 ml-2"
            >
              Limpiar todo
            </button>
          </div>
        )}
      </motion.div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          {loading ? (
            'Cargando...'
          ) : (
            <>
              Mostrando <span className="text-emerald-400 font-medium">{filteredBooks.length}</span> de{' '}
              <span className="text-foreground font-medium">{books.length}</span> entradas
            </>
          )}
        </p>
      </div>

      {/* Books Grid/List */}
      {loading ? (
        <div className={cn(
          "grid gap-6",
          viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
        )}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={cn(
              "rounded-xl bg-emerald-950/20 animate-pulse",
              viewMode === 'grid' ? "aspect-[2/3]" : "h-48"
            )} />
          ))}
        </div>
      ) : filteredBooks.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen className="h-16 w-16 text-emerald-500/30 mx-auto mb-4" />
          <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
            No se encontraron resultados
          </h3>
          <p className="text-muted-foreground mb-4">
            Intenta con otros términos de búsqueda o filtros diferentes.
          </p>
          <Button onClick={clearFilters} variant="outline" className="border-emerald-500/30">
            Limpiar filtros
          </Button>
        </div>
      ) : (
        <div className={cn(
          "grid gap-6",
          viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
        )}>
          {filteredBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <BookCard 
                book={book} 
                variant={viewMode === 'list' ? 'compact' : 'default'} 
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function BlogPage() {
  return (
    <Suspense fallback={
      <div className="container py-12">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-64 bg-emerald-950/20 rounded" />
          <div className="h-12 bg-emerald-950/20 rounded" />
          <div className="grid grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-emerald-950/20 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    }>
      <BlogContent />
    </Suspense>
  )
}
