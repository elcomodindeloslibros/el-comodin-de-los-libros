'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Quote, AlertTriangle, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { authorData, sagasData } from '@/lib/utils'

export function AuthorPreview() {
  const featuredSagas = [sagasData.herenciasMalditas, sagasData.mentesRotas]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-emerald-950/10 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-emerald-600/5 rounded-full blur-[80px] -translate-y-1/2" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Author Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative mx-auto w-80 h-80 md:w-96 md:h-96">
              {/* Glow */}
              <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-[60px]" />
              
              {/* Image */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-emerald-500/30 glow-emerald">
                <Image
                  src="/images/ay-escarlata-avatar.jpg"
                  alt={authorData.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Warning Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-4 -right-4 p-4 rounded-xl bg-card border border-amber-500/30 shadow-xl max-w-xs"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground italic">
                    "{authorData.warning}"
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Author Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Label */}
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-emerald-400" />
              <span className="text-sm text-emerald-400 font-medium">Conoce a la autora</span>
            </div>

            {/* Name */}
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gradient mb-4">
              {authorData.name}
            </h2>

            {/* Bio */}
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              {authorData.bio}
            </p>

            {/* Philosophy */}
            <div className="relative p-6 rounded-xl bg-emerald-950/20 border border-emerald-500/20 mb-8">
              <Quote className="absolute top-4 left-4 h-8 w-8 text-emerald-500/20" />
              <p className="text-foreground italic pl-8">
                {authorData.philosophy}
              </p>
            </div>

            {/* Sagas Preview */}
            <div className="space-y-4 mb-8">
              <h3 className="font-serif font-semibold text-foreground">Sus Sagas</h3>
              <div className="flex flex-wrap gap-3">
                {featuredSagas.map((saga) => (
                  <div
                    key={saga.id}
                    className="px-4 py-2 rounded-lg bg-card border border-emerald-500/20 text-sm"
                  >
                    <span className="text-emerald-400 font-medium">{saga.name}</span>
                    <span className="text-muted-foreground ml-2">
                      ({saga.books.length} libros)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Link href="/ay-escarlata">
              <Button
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-500 text-white group"
              >
                Conocer más sobre {authorData.name}
                <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
