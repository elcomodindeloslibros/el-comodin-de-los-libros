# El Comodín de los Libros

Un blog literario completo con panel de administración usando Notion como CMS. Desarrollado con Next.js 14, TypeScript, Tailwind CSS y Notion API.

![El Comodín de los Libros](public/images/og-image.jpg)

## Características

- **Panel de Administración (Notion CMS)**: Escribe y gestiona entradas directamente en Notion
- **Múltiples páginas**: Home, Blog, Entradas individuales, Perfil de autora, Guía literaria, Categorías
- **Diseño literario**: Fondos oscuros con acentos verdes esmeralda
- **Animaciones suaves**: Efectos de partículas, transiciones y micro-interacciones
- **Totalmente responsive**: Optimizado para todos los dispositivos
- **ISR (Incremental Static Regeneration)**: Actualización automática de contenido
- **SEO optimizado**: Meta tags, Open Graph, estructura semántica

## Estructura del Proyecto

```
app/
├── page.tsx                    # Página principal (Home)
├── layout.tsx                  # Layout principal
├── globals.css                 # Estilos globales
├── blog/
│   ├── page.tsx               # Página de listado de entradas
│   └── [slug]/
│       └── page.tsx           # Página de entrada individual
├── ay-escarlata/
│   └── page.tsx               # Perfil de la autora
├── conoce-ay/
│   └── page.tsx               # Página de la guía literaria
├── categorias/
│   └── page.tsx               # Página de categorías
└── sobre-el-blog/
    └── page.tsx               # Página "Sobre el Blog"

components/
├── navbar.tsx                 # Navegación principal
├── footer.tsx                 # Pie de página
├── hero.tsx                   # Sección hero de la home
├── book-card.tsx              # Tarjeta de libro
├── featured-books.tsx         # Sección de libros destacados
├── categories-section.tsx     # Sección de categorías
├── author-preview.tsx         # Vista previa de la autora
└── newsletter.tsx             # Sección de newsletter

lib/
├── notion.ts                  # Cliente de Notion API
├── utils.ts                   # Utilidades y datos
└── ...

types/
└── index.ts                   # Tipos de TypeScript
```

## Requisitos Previos

- Node.js 18+ 
- Una cuenta de Notion
- Una integración de Notion (API token)

## Configuración de Notion como CMS

### Paso 1: Crear una Integración de Notion

1. Ve a [Notion Integrations](https://www.notion.so/my-integrations)
2. Haz clic en "New integration"
3. Dale un nombre (ej: "El Comodín de los Libros")
4. Selecciona el workspace donde crearás la base de datos
5. Copia el "Internal Integration Token"

### Paso 2: Crear la Base de Datos en Notion

1. Crea una nueva página en Notion
2. Agrega una base de datos (Database) en vista de tabla
3. Configura las siguientes propiedades:

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| Título | Title | Título del libro |
| Autor | Rich Text | Nombre del autor |
| Categoría | Select | Categoría del libro |
| Imagen de portada | Files & media | Portada del libro |
| Texto del resumen | Rich Text | Contenido completo del resumen |
| ¿Es mi libro? | Checkbox | Marcar si es de AY_Escarlata |
| Enlace de Amazon | URL | Link de compra (solo si es mi libro) |
| Fecha de publicación | Date | Fecha de publicación |
| Etiquetas | Multi-select | Tags del libro |
| Slug | Formula | `replaceAll(replaceAll(lower(prop("Título")), " ", "-"), "[^a-z0-9-]", "")` |

### Paso 3: Compartir la Base de Datos

1. Abre tu base de datos en Notion
2. Haz clic en "Share" (arriba a la derecha)
3. Agrega tu integración como colaborador
4. Copia el ID de la base de datos de la URL

### Paso 4: Configurar Variables de Entorno

```bash
# Copiar el archivo de ejemplo
cp .env.example .env.local

# Editar .env.local con tus credenciales
NOTION_API_TOKEN=secret_tu_token_aqui
NOTION_DATABASE_ID=tu_database_id_aqui
```

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/el-comodin-de-los-libros.git
cd el-comodin-de-los-libros

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Construcción para Producción

```bash
# Construir la aplicación
npm run build

# Iniciar servidor de producción
npm start
```

## Despliegue en Vercel

### Paso 1: Crear cuenta en Vercel

1. Ve a [Vercel](https://vercel.com)
2. Regístrate con GitHub, GitLab o email

### Paso 2: Importar proyecto

1. Haz clic en "Add New Project"
2. Importa tu repositorio de GitHub/GitLab
3. Selecciona el proyecto "el-comodin-de-los-libros"

### Paso 3: Configurar variables de entorno

En la configuración del proyecto en Vercel, agrega:

```
NOTION_API_TOKEN=secret_tu_token_aqui
NOTION_DATABASE_ID=tu_database_id_aqui
NEXT_PUBLIC_SITE_URL=https://tu-dominio.vercel.app
```

### Paso 4: Desplegar

Haz clic en "Deploy" y espera a que se complete el proceso.

## Configuración de Dominio Personalizado

### Opción 1: Comprar dominio en Vercel

1. En tu dashboard de Vercel, ve a tu proyecto
2. Ve a "Settings" > "Domains"
3. Haz clic en "Add"
4. Busca y compra tu dominio (ej: elcomomindeloslibros.com)
5. Vercel configurará automáticamente los DNS

### Opción 2: Usar dominio existente

1. Ve a "Settings" > "Domains" en tu proyecto de Vercel
2. Ingresa tu dominio (ej: blog.tudominio.com)
3. Vercel te dará registros DNS para configurar:
   - **Para dominio raíz (ej: tudominio.com)**:
     - Tipo: A
     - Nombre: @
     - Valor: 76.76.21.21
   
   - **Para subdominio (ej: blog.tudominio.com)**:
     - Tipo: CNAME
     - Nombre: blog
     - Valor: cname.vercel-dns.com

4. Configura estos registros en tu proveedor de dominio (GoDaddy, Namecheap, etc.)
5. Espera la propagación DNS (puede tomar hasta 48 horas)

### Opción 3: Configurar en Cloudflare (Recomendado)

1. Añade tu dominio a Cloudflare
2. Ve a "DNS" > "Records"
3. Agrega un registro CNAME:
   - Tipo: CNAME
   - Nombre: blog (o el subdominio que prefieras)
   - Target: cname.vercel-dns.com
   - TTL: Auto
4. Guarda y espera la propagación

## Configuración de ISR (Regeneración Estática Incremental)

El blog está configurado con ISR para actualizar el contenido automáticamente:

```javascript
// next.config.js
const nextConfig = {
  revalidate: 60, // Revalidar cada 60 segundos
}
```

Para forzar una actualización manual, puedes:

1. **Webhook de Notion** (Próximamente): Configurar un webhook para revalidar automáticamente
2. **Redeploy manual**: Haz clic en "Redeploy" en Vercel
3. **API de revalidación**: Implementar un endpoint de revalidación

## Personalización

### Cambiar colores

Edita `tailwind.config.js`:

```javascript
colors: {
  emerald: {
    // Modifica estos valores
    500: '#10b981', // Color principal
    600: '#059669', // Color hover
  }
}
```

### Cambiar tipografía

Edita `src/app/layout.tsx`:

```typescript
// Cambia las fuentes de Google
const playfair = Playfair_Display({...}) // Títulos
const inter = Inter({...}) // Cuerpo
```

### Agregar nuevas categorías

Edita `src/lib/utils.ts`:

```typescript
export const categoriesList = [
  // Agrega nuevas categorías aquí
  { 
    id: 'nueva-categoria', 
    name: 'Nueva Categoría', 
    slug: 'nueva-categoria',
    icon: 'IconName',
    description: 'Descripción' 
  },
]
```

## Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construir para producción
npm run start    # Iniciar servidor de producción
npm run lint     # Ejecutar ESLint
```

## Tecnologías Utilizadas

- [Next.js 14](https://nextjs.org/) - Framework React
- [TypeScript](https://www.typescriptlang.org/) - Tipado estático
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Notion API](https://developers.notion.com/) - CMS
- [Framer Motion](https://www.framer.com/motion/) - Animaciones
- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI
- [Lucide React](https://lucide.dev/) - Iconos

## Contribuir

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

## Contacto

- Blog: [El Comodín de los Libros](https://elcomomindeloslibros.com)
- Email: contacto@elcomomindeloslibros.com
- Autora: AY_Escarlata

---

<p align="center">
  Hecho con ❤️ y muchos libros
</p>
