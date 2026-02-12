'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  BookOpen, Sparkles, Heart, Target, Eye, 
  Quote, ArrowRight, Calendar, Users, Library
} from 'lucide-react'
import { blogInfo, authorData, guideData } from '@/lib/utils'

const stats = [
  { label: 'Libros reseñados', value: '50+', icon: BookOpen },
  { label: 'Sagas publicadas', value: '3', icon: Library },
  { label: 'Categorías', value: '13', icon: Sparkles },
  { label: 'Lectores', value: '1000+', icon: Users },
]

const values = [
  {
    icon: Heart,
    title: 'Pasión por la lectura',
    description: 'Creemos en el poder transformador de los libros y su capacidad de cambiar vidas.',
  },
  {
    icon: Target,
    title: 'Calidad sobre cantidad',
    description: 'Cada reseña es elaborada con dedicación, análisis profundo y honestidad.',
  },
  {
    icon: Eye,
    title: 'Diversidad de perspectivas',
    description: 'Exploramos todos los géneros y damos voz a diferentes estilos y autoras.',
  },
]

export default function SobreElBlogPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/20 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[120px]" />

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950/50 border border-emerald-500/30 mb-6">
              <BookOpen className="h-4 w-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">Nuestra historia</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Sobre <span className="text-gradient">El Comodín</span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              {blogInfo.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-t border-emerald-900/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-card border border-emerald-900/30"
              >
                <stat.icon className="h-8 w-8 text-emerald-400 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gradient mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 border-t border-emerald-900/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-card border border-emerald-900/30"
            >
              <div className="p-3 rounded-lg bg-emerald-950/30 w-fit mb-4">
                <Target className="h-6 w-6 text-emerald-400" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Nuestra Misión
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {blogInfo.mission}
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-card border border-emerald-900/30"
            >
              <div className="p-3 rounded-lg bg-emerald-950/30 w-fit mb-4">
                <Eye className="h-6 w-6 text-emerald-400" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Nuestra Visión
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {blogInfo.vision}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 border-t border-emerald-900/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Nuestros <span className="text-gradient">Valores</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Los principios que guían cada reseña, análisis y recomendación que publicamos.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-emerald-900/30 text-center"
              >
                <div className="p-3 rounded-lg bg-emerald-950/30 w-fit mx-auto mb-4">
                  <value.icon className="h-6 w-6 text-emerald-400" />
                </div>
                <h3 className="font-serif font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Team */}
      <section className="py-20 border-t border-emerald-900/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Quién hay <span className="text-gradient">detrás</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Conoce a las voces que hacen posible este espacio literario.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* AY - Guide */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-card border border-emerald-900/30"
            >
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-emerald-500/30 flex-shrink-0">
                  <Image
                    src="/images/ay-avatar.jpg"
                    alt={guideData.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {guideData.name}
                  </h3>
                  <p className="text-emerald-400 text-sm mb-2">Guía Literaria Virtual</p>
                  <p className="text-sm text-muted-foreground">
                    {guideData.function}
                  </p>
                  <Link 
                    href="/conoce-ay"
                    className="inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 mt-3"
                  >
                    Conocer más
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* AY_Escarlata - Author */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-card border border-emerald-900/30"
            >
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-emerald-500/30 flex-shrink-0">
                  <Image
                    src="/images/ay-escarlata-avatar.jpg"
                    alt={authorData.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-gradient">
                    {authorData.name}
                  </h3>
                  <p className="text-emerald-400 text-sm mb-2">Escritora</p>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {authorData.bio}
                  </p>
                  <Link 
                    href="/ay-escarlata"
                    className="inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 mt-3"
                  >
                    Conocer más
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 border-t border-emerald-900/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Quote className="h-12 w-12 text-emerald-500/20 mx-auto mb-6" />
            <blockquote className="font-serif text-2xl md:text-3xl text-foreground italic leading-relaxed mb-6">
              "Un libro es un comodín que te lleva a mundos distintos al nuestro. 
              Cada página es una puerta, cada historia una aventura esperando ser vivida."
            </blockquote>
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span className="text-emerald-400 font-medium">El Comodín de los Libros</span>
            </div>
          </motion.div>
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
              ¿Listo para <span className="text-gradient">comenzar</span>?
            </h2>
            <p className="text-muted-foreground mb-8">
              Explora nuestras reseñas, descubre nuevas historias y únete a nuestra comunidad de lectores.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/blog">
                <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition-colors">
                  <BookOpen className="h-5 w-5 inline mr-2" />
                  Explorar el Blog
                </button>
              </Link>
              <Link href="/categorias">
                <button className="px-6 py-3 border border-emerald-500/30 hover:bg-emerald-950/30 text-foreground font-medium rounded-lg transition-colors">
                  <Sparkles className="h-5 w-5 inline mr-2 text-emerald-400" />
                  Ver categorías
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
