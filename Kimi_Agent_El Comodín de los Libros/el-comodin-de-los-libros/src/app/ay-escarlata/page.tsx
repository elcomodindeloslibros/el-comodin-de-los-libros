'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  AlertTriangle, BookOpen, ShoppingCart, Star, 
  ChevronRight, Quote, Feather, Sparkles 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { authorData, sagasData } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface BookCardProps {
  book: {
    id: string
    title: string
    coverImage: string
    synopsis: string
    amazonLink: string
    publishedDate?: string
    pageCount?: number
  }
  sagaName: string
}

function SagaBookCard({ book, sagaName }: BookCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative overflow-hidden rounded-xl bg-literary-card border border-emerald-900/30",
        "hover:border-emerald-500/40 transition-all duration-500"
      )}
    >
      <div className="grid md:grid-cols-[200px,1fr] gap-0">
        {/* Cover */}
        <div className="relative aspect-[2/3] md:aspect-auto overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/50 to-emerald-900/30 flex items-center justify-center">
            <BookOpen className="h-16 w-16 text-emerald-500/30" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent md:bg-gradient-to-r" />
          
          {/* Saga Badge */}
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="text-xs bg-background/80 backdrop-blur-sm">
              {sagaName}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col">
          <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-emerald-400 transition-colors mb-2">
            {book.title}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
            {book.synopsis}
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            {book.publishedDate && (
              <span>{new Date(book.publishedDate).getFullYear()}</span>
            )}
            {book.pageCount && (
              <span>{book.pageCount} páginas</span>
            )}
          </div>

          <a
            href={book.amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <Button 
              size="sm" 
              className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-white"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Comprar en Amazon
            </Button>
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function AYEscarlataPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/20 via-background to-background" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] -translate-y-1/2" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-[100px] -translate-y-1/2" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto lg:mx-0"
            >
              <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
                {/* Glow */}
                <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-[60px] animate-pulse" />
                
                {/* Avatar */}
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-emerald-500/30 glow-emerald">
                  <Image
                    src="/images/ay-escarlata-avatar.jpg"
                    alt={authorData.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Decorative */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 border border-emerald-500/10 rounded-2xl"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Label */}
              <div className="flex items-center gap-2 mb-4">
                <Feather className="h-5 w-5 text-emerald-400" />
                <span className="text-sm text-emerald-400 font-medium">La Autora</span>
              </div>

              {/* Name */}
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gradient mb-6">
                {authorData.name}
              </h1>

              {/* Bio */}
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {authorData.bio}
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-emerald-400" />
                  <span className="text-foreground font-semibold">10</span>
                  <span className="text-muted-foreground">libros publicados</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-emerald-400" />
                  <span className="text-foreground font-semibold">3</span>
                  <span className="text-muted-foreground">sagas</span>
                </div>
              </div>

              {/* Warning */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="p-6 rounded-xl bg-amber-950/20 border border-amber-500/30"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif font-semibold text-amber-400 mb-2">
                      Advertencia del Autor
                    </h3>
                    <p className="text-sm text-muted-foreground italic leading-relaxed">
                      "{authorData.warning}"
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 border-t border-emerald-900/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Quote className="h-12 w-12 text-emerald-500/20 mx-auto mb-6" />
            <blockquote className="font-serif text-2xl md:text-3xl text-foreground italic leading-relaxed mb-6">
              {authorData.philosophy}
            </blockquote>
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span className="text-emerald-400 font-medium">{authorData.name}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sagas Section */}
      <section className="py-20 border-t border-emerald-900/30">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Las <span className="text-gradient">Sagas</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tres universos literarios donde la perfección es cárcel, el amor es enfermedad 
              y la obediencia se revela como la más traicionera de las rebeldías.
            </p>
          </motion.div>

          {/* Herencias Malditas */}
          <div id="herencias-malditas" className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-3">
                <Badge className="bg-emerald-600 text-white">
                  Completada
                </Badge>
                <span className="text-sm text-muted-foreground">
                  5 libros
                </span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
                {sagasData.herenciasMalditas.name}
              </h3>
              <p className="text-muted-foreground max-w-3xl">
                {sagasData.herenciasMalditas.description}
              </p>
            </motion.div>

            <div className="space-y-6">
              {sagasData.herenciasMalditas.books.map((book, index) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SagaBookCard book={book} sagaName={sagasData.herenciasMalditas.name} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mentes Rotas */}
          <div id="mentes-rotas" className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-3">
                <Badge className="bg-emerald-600 text-white">
                  Completada
                </Badge>
                <span className="text-sm text-muted-foreground">
                  5 libros
                </span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
                {sagasData.mentesRotas.name}
              </h3>
              <p className="text-muted-foreground max-w-3xl">
                {sagasData.mentesRotas.description}
              </p>
            </motion.div>

            <div className="space-y-6">
              {sagasData.mentesRotas.books.map((book, index) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SagaBookCard book={book} sagaName={sagasData.mentesRotas.name} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* A Mordidas */}
          <div id="a-mordidas">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-emerald-950/10 border border-emerald-500/20 border-dashed"
            >
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="outline" className="border-amber-500/30 text-amber-400">
                  En desarrollo
                </Badge>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
                {sagasData.aMordidas.name}
              </h3>
              <p className="text-muted-foreground mb-4">
                {sagasData.aMordidas.description}
              </p>
              <div className="flex items-center gap-2 text-emerald-400">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm">Próximamente...</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-emerald-900/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              ¿Listo para <span className="text-gradient">sumergirte</span>?
            </h2>
            <p className="text-muted-foreground mb-8">
              Explora el blog para encontrar reseñas, análisis y recomendaciones 
              de todos los géneros literarios.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/blog">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Explorar el Blog
                </Button>
              </Link>
              <Link href="/conoce-ay">
                <Button size="lg" variant="outline" className="border-emerald-500/30">
                  <Sparkles className="h-5 w-5 mr-2 text-emerald-400" />
                  Conoce a AY
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
