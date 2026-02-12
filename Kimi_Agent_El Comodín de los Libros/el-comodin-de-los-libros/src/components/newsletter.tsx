'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, CheckCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setEmail('')
      }, 3000)
    }
  }

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 via-background to-emerald-950/30" />
      
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-950/50 border border-emerald-500/30 mb-6">
            <Mail className="h-8 w-8 text-emerald-400" />
          </div>

          {/* Title */}
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Únete a nuestra <span className="text-gradient">comunidad</span>
          </h2>

          {/* Description */}
          <p className="text-muted-foreground text-lg mb-8">
            Recibe las últimas reseñas, recomendaciones personalizadas y noticias exclusivas 
            sobre los libros de AY_Escarlata directamente en tu correo.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 bg-card border-emerald-500/30 focus:border-emerald-500/50"
                required
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="h-12 px-6 bg-emerald-600 hover:bg-emerald-500 text-white"
              disabled={submitted}
            >
              {submitted ? (
                <>
                  <CheckCircle className="h-5 w-5 mr-2" />
                  ¡Suscrito!
                </>
              ) : (
                <>
                  <Send className="h-5 w-5 mr-2" />
                  Suscribirme
                </>
              )}
            </Button>
          </form>

          {/* Note */}
          <p className="text-xs text-muted-foreground mt-4">
            Al suscribirte, aceptas recibir correos de El Comodín de los Libros. 
            Puedes darte de baja en cualquier momento.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {[
              'Reseñas semanales',
              'Recomendaciones personalizadas',
              'Noticias de AY_Escarlata',
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                {feature}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
