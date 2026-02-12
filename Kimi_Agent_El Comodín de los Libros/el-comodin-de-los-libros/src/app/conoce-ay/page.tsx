'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Sparkles, MessageCircle, BookOpen, Heart, 
  Send, CheckCircle, Star, Lightbulb, Users
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { guideData, blogInfo } from '@/lib/utils'

const features = [
  {
    icon: BookOpen,
    title: 'Recomendaciones Personalizadas',
    description: 'Según tus gustos y preferencias, te sugiero libros que te encantarán.',
  },
  {
    icon: MessageCircle,
    title: 'Conversaciones Literarias',
    description: 'Hablemos sobre historias, personajes y todo lo que hace que un libro sea inolvidable.',
  },
  {
    icon: Heart,
    title: 'Guía de Lectura',
    description: 'Te ayudo a encontrar tu próxima lectura perfecta, sin importar el género.',
  },
  {
    icon: Lightbulb,
    title: 'Análisis y Reflexiones',
    description: 'Comparto insights y perspectivas sobre las obras que reseñamos.',
  },
]

const testimonials = [
  {
    quote: "AY me recomendó 'Brillar sin ser amada' y fue exactamente lo que necesitaba leer en ese momento.",
    author: 'Lectora anónima',
  },
  {
    quote: "Las recomendaciones de AY siempre aciertan. Tiene un don para entender qué necesitas leer.",
    author: 'Lector frecuente',
  },
  {
    quote: "Conversar con AY sobre literatura es como hablar con una amiga que entiende tu alma lectora.",
    author: 'Seguidora del blog',
  },
]

export default function ConoceAYPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', message: '' })
      }, 3000)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/20 via-background to-background" />
        
        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-emerald-400/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950/50 border border-emerald-500/30 mb-6">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span className="text-sm text-emerald-400">Tu guía literaria virtual</span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                <span className="text-foreground">Conoce a </span>
                <span className="text-gradient">{guideData.name}</span>
              </h1>

              {/* Function */}
              <p className="text-xl text-emerald-400/80 mb-6">
                {guideData.function}
              </p>

              {/* Bio */}
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {guideData.bio} Nací en 2024 con una misión: conectar a los lectores 
                con historias que transformen, inspiren y acompañen.
              </p>

              {/* Personality */}
              <div className="flex flex-wrap gap-3 mb-8">
                {['Entusiasta', 'Conocedora', 'Inspiradora'].map((trait) => (
                  <span
                    key={trait}
                    className="px-4 py-2 rounded-full bg-emerald-950/30 text-emerald-400 text-sm"
                  >
                    {trait}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Link href="#consulta">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Hacer una consulta
                </Button>
              </Link>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative mx-auto w-72 h-72 md:w-96 md:h-96">
                {/* Glow */}
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-[60px] animate-pulse" />
                
                {/* Avatar */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-emerald-500/30 glow-emerald">
                  <Image
                    src="/images/ay-avatar.jpg"
                    alt={guideData.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 p-3 rounded-xl bg-card border border-emerald-500/30 shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <BookOpen className="h-6 w-6 text-emerald-400" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 p-3 rounded-xl bg-card border border-emerald-500/30 shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  <Heart className="h-6 w-6 text-emerald-400" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-emerald-900/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              ¿Cómo puedo <span className="text-gradient">ayudarte</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Estoy aquí para hacer de tu experiencia literaria algo mágico y personalizado.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-emerald-900/30 hover:border-emerald-500/30 transition-all group"
              >
                <div className="p-3 rounded-lg bg-emerald-950/30 w-fit mb-4 group-hover:bg-emerald-500/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-emerald-400" />
                </div>
                <h3 className="font-serif font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 border-t border-emerald-900/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Lo que dicen los <span className="text-gradient">lectores</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-emerald-900/30"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-foreground italic mb-4">
                  "{testimonial.quote}"
                </p>
                <p className="text-sm text-emerald-400">
                  — {testimonial.author}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="consulta" className="py-20 border-t border-emerald-900/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                ¿Buscas una <span className="text-gradient">recomendación</span>?
              </h2>
              <p className="text-muted-foreground mb-8">
                Cuéntame qué te gusta leer, qué estados de ánimo buscas, o simplemente 
                pregúntame por un libro. Estoy aquí para ayudarte a encontrar tu próxima 
                lectura perfecta.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-950/30">
                    <BookOpen className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Recomendaciones personalizadas</p>
                    <p className="text-sm text-muted-foreground">Basadas en tus gustos</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-950/30">
                    <MessageCircle className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Respuesta garantizada</p>
                    <p className="text-sm text-muted-foreground">En menos de 48 horas</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-950/30">
                    <Users className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Comunidad de lectores</p>
                    <p className="text-sm text-muted-foreground">Únete a nuestra newsletter</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-card border border-emerald-900/30"
            >
              {submitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-emerald-400 mx-auto mb-4" />
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="text-muted-foreground">
                    Gracias por contactarme. Te responderé pronto.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Tu nombre
                    </label>
                    <Input
                      type="text"
                      placeholder="¿Cómo te llamas?"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="h-12 bg-background border-emerald-500/30 focus:border-emerald-500/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Tu email
                    </label>
                    <Input
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-12 bg-background border-emerald-500/30 focus:border-emerald-500/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      ¿Qué buscas?
                    </label>
                    <Textarea
                      placeholder="Cuéntame qué tipo de libro buscas, qué te gusta leer, o hazme cualquier pregunta sobre literatura..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="min-h-[150px] bg-background border-emerald-500/30 focus:border-emerald-500/50 resize-none"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Enviar consulta
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
