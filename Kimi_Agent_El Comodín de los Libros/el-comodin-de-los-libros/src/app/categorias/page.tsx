'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Heart, Rocket, Microscope, PenTool, Landmark, Brain, 
  Plane, Feather, Palette, Briefcase, BookOpen, Sparkles, Star, ArrowRight 
} from 'lucide-react'
import { categoriesList } from '@/lib/utils'
import { cn } from '@/lib/utils'

const iconMap: { [key: string]: React.ElementType } = {
  Heart,
  Rocket,
  Microscope,
  PenTool,
  Landmark,
  Brain,
  Plane,
  Feather,
  Palette,
  Briefcase,
  BookOpen,
  Sparkles,
  Star,
}

export default function CategoriasPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/20 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px]" />

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950/50 border border-emerald-500/30 mb-6">
              <Grid3X3 className="h-4 w-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">Explora</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Todas las <span className="text-gradient">Categorías</span>
            </h1>

            <p className="text-muted-foreground text-lg">
              Desde romance hasta ciencia ficción, pasando por historia y filosofía. 
              Encuentra el género que más te apasione y descubre tu próxima lectura.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 pb-20">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoriesList.map((category, index) => {
              const Icon = iconMap[category.icon || 'BookOpen']
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={`/blog?categoria=${category.slug}`}>
                    <div
                      className={cn(
                        "group relative p-8 rounded-2xl bg-card border border-border/50 h-full",
                        "hover:border-emerald-500/40 hover:bg-emerald-950/10 transition-all duration-300",
                        "flex flex-col items-center text-center"
                      )}
                    >
                      {/* Icon */}
                      <div className="p-4 rounded-xl bg-emerald-950/30 group-hover:bg-emerald-500/20 transition-colors mb-4">
                        <Icon className="h-8 w-8 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
                      </div>

                      {/* Content */}
                      <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-emerald-400 transition-colors mb-2">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {category.description}
                      </p>

                      {/* Arrow */}
                      <div className="mt-auto flex items-center gap-2 text-emerald-400 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        <span className="text-sm font-medium">Explorar</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>

                      {/* Decorative */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/5 group-hover:to-transparent transition-all" />
                    </div>
                  </Link>
                </motion.div>
              )
            })}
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
              ¿No encuentras lo que <span className="text-gradient">buscas</span>?
            </h2>
            <p className="text-muted-foreground mb-8">
              Explora todas nuestras entradas o contacta a AY para una recomendación personalizada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/blog">
                <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition-colors">
                  <BookOpen className="h-5 w-5 inline mr-2" />
                  Ver todas las entradas
                </button>
              </Link>
              <Link href="/conoce-ay">
                <button className="px-6 py-3 border border-emerald-500/30 hover:bg-emerald-950/30 text-foreground font-medium rounded-lg transition-colors">
                  <Sparkles className="h-5 w-5 inline mr-2 text-emerald-400" />
                  Pedir recomendación
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

// Need to import this for the icon
import { Grid3X3 } from 'lucide-react'
