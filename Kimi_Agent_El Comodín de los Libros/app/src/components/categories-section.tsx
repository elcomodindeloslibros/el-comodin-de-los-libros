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

export function CategoriesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-literary" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explora por <span className="text-gradient">Categorías</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Desde romance hasta ciencia ficción, pasando por historia y filosofía. 
            Encuentra el género que más te apasione.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categoriesList.map((category, index) => {
            const Icon = iconMap[category.icon || 'BookOpen']
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/blog?categoria=${category.slug}`}>
                  <div
                    className={cn(
                      "group relative p-6 rounded-xl bg-card border border-border/50",
                      "hover:border-emerald-500/40 hover:bg-emerald-950/20 transition-all duration-300",
                      "flex flex-col items-center text-center gap-3 h-full"
                    )}
                  >
                    <div className="p-3 rounded-lg bg-emerald-950/30 group-hover:bg-emerald-500/20 transition-colors">
                      <Icon className="h-6 w-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground group-hover:text-emerald-400 transition-colors text-sm">
                        {category.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {category.description}
                      </p>
                    </div>
                    
                    {/* Hover Arrow */}
                    <ArrowRight className="h-4 w-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 absolute bottom-3" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/categorias"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
          >
            Ver todas las categorías
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
