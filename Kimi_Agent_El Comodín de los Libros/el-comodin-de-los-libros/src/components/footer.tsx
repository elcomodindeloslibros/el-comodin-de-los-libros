'use client'

import Link from 'next/link'
import { BookOpen, Heart, Mail, Instagram, Twitter, Facebook } from 'lucide-react'
import { blogInfo } from '@/lib/utils'

const footerLinks = {
  navegacion: [
    { label: 'Inicio', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'Categorías', href: '/categorias' },
    { label: 'Sobre el Blog', href: '/sobre-el-blog' },
  ],
  autora: [
    { label: 'AY_Escarlata', href: '/ay-escarlata' },
    { label: 'Herencias Malditas', href: '/ay-escarlata#herencias-malditas' },
    { label: 'Mentes Rotas', href: '/ay-escarlata#mentes-rotas' },
    { label: 'Conoce a AY', href: '/conoce-ay' },
  ],
  legal: [
    { label: 'Política de Privacidad', href: '/privacidad' },
    { label: 'Términos de Uso', href: '/terminos' },
    { label: 'Cookies', href: '/cookies' },
  ],
}

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Mail, href: 'mailto:contacto@elcomomindeloslibros.com', label: 'Email' },
]

export function Footer() {
  return (
    <footer className="border-t border-emerald-900/30 bg-background/50 backdrop-blur-sm">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <BookOpen className="h-8 w-8 text-emerald-500 transition-all duration-300 group-hover:text-emerald-400" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-semibold text-gradient">
                  El Comodín de los Libros
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4 max-w-sm">
              {blogInfo.description}
            </p>
            <p className="text-emerald-500/80 text-sm italic mb-6">
              "{blogInfo.slogan}"
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-lg bg-emerald-950/30 text-muted-foreground hover:text-emerald-400 hover:bg-emerald-950/50 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">
              Navegación
            </h3>
            <ul className="space-y-2">
              {footerLinks.navegacion.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Author */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">
              La Autora
            </h3>
            <ul className="space-y-2">
              {footerLinks.autora.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-emerald-900/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} {blogInfo.name}. Todos los derechos reservados.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Hecho con <Heart className="h-4 w-4 text-emerald-500 fill-emerald-500" /> para los amantes de los libros
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
