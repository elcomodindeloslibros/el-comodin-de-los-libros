import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const d = new Date(date)
  return d.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function slugify(text: string): string {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length).trim() + '...'
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '')
}

export function generateExcerpt(content: string, maxLength: number = 200): string {
  const plainText = stripHtml(content)
  return truncate(plainText, maxLength)
}

export const categoriesList = [
  { id: 'romance', name: 'Novela Romántica', slug: 'novela-romantica', icon: 'Heart', description: 'Historias de amor y pasión' },
  { id: 'scifi', name: 'Ciencia Ficción', slug: 'ciencia-ficcion', icon: 'Rocket', description: 'Viajes al futuro y más allá' },
  { id: 'science', name: 'Informes Científicos', slug: 'informes-cientificos', icon: 'Microscope', description: 'Descubrimientos y avances' },
  { id: 'essays', name: 'Ensayos', slug: 'ensayos', icon: 'PenTool', description: 'Reflexiones y análisis' },
  { id: 'history', name: 'Historia', slug: 'historia', icon: 'Landmark', description: 'El pasado que nos define' },
  { id: 'psychology', name: 'Psicología', slug: 'psicologia', icon: 'Brain', description: 'La mente humana' },
  { id: 'travel', name: 'Viajes', slug: 'viajes', icon: 'Plane', description: 'Aventuras por el mundo' },
  { id: 'poetry', name: 'Poesía', slug: 'poesia', icon: 'Feather', description: 'Versos que emocionan' },
  { id: 'art', name: 'Arte', slug: 'arte', icon: 'Palette', description: 'Expresión creativa' },
  { id: 'business', name: 'Negocios', slug: 'negocios', icon: 'Briefcase', description: 'Mundo empresarial' },
  { id: 'philosophy', name: 'Filosofía', slug: 'filosofia', icon: 'BookOpen', description: 'Preguntas eternas' },
  { id: 'fantasy', name: 'Fantasía', slug: 'fantasia', icon: 'Sparkles', description: 'Magia y mundos imaginarios' },
  { id: 'ayescarlata', name: 'Libros de AY_Escarlata', slug: 'libros-ay-escarlata', icon: 'Star', description: 'Obras de la autora' },
]

export const sagasData = {
  herenciasMalditas: {
    id: 'herencias-malditas',
    name: 'Herencias Malditas',
    description: 'Cinco historias sobre identidad, sacrificio y los fantasmas que heredamos. Cuentos cortos que exploran las herencias invisibles que moldean nuestras vidas.',
    status: 'completed' as const,
    books: [
      {
        id: 'brillar-sin-ser-amada',
        title: 'Brillar sin ser amada',
        saga: 'Herencias Malditas',
        sagaOrder: 1,
        coverImage: '/images/brillar-sin-ser-amada.jpg',
        synopsis: 'Jana Blakmon nació en una familia donde el oro llegó como herencia desde el minuto cero. Pero el brillo no calienta cuando nadie te enseña a arder. Una historia sobre aprender a brillar sin que nadie te enseñe a arder, sobre las niñas que fueron espejos antes de ser personas.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE001',
        publishedDate: '2025-01-15',
        pageCount: 85
      },
      {
        id: 'pacto-de-sangre',
        title: 'Pacto de sangre',
        saga: 'Herencias Malditas',
        sagaOrder: 2,
        coverImage: '/images/pacto-de-sangre.jpg',
        synopsis: 'Nacieron a los siete minutos de diferencia. Al primero lo llamaron Luca; al segundo, León. Pero el médico decidió en diez segundos. Así nació la mentira. Una historia sobre hermanos que se convirtieron en espejos rotos el uno del otro.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE002',
        publishedDate: '2025-02-01',
        pageCount: 92
      },
      {
        id: 'ese-no-es-mi-nombre',
        title: 'Ese no es mi nombre',
        saga: 'Herencias Malditas',
        sagaOrder: 3,
        coverImage: '/images/ese-no-es-mi-nombre.jpg',
        synopsis: 'Algunos nombres nos son dados, otros nos son impuestos, y hay quienes pierden el suyo en el silencio de los otros. Una historia sobre identidad, sobre los nombres que cargamos y los que rechazamos.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE003',
        publishedDate: '2025-03-01',
        pageCount: 78
      },
      {
        id: 'bitacoras',
        title: 'Bitácoras',
        saga: 'Herencias Malditas',
        sagaOrder: 4,
        coverImage: '/images/bitacoras.jpg',
        synopsis: 'El Siete repite su vida en un ciclo infinito de purgatorio, buscando un error que nunca cometió. Cada bitácora es un intento de escapar, de entender, de perdonar.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE004',
        publishedDate: '2025-04-01',
        pageCount: 88
      },
      {
        id: 'la-pureza-del-metal',
        title: 'La pureza del metal',
        saga: 'Herencias Malditas',
        sagaOrder: 5,
        coverImage: '/images/la-pureza-del-metal.jpg',
        synopsis: 'Kala se divide en dos para sobrevivir, construyendo un túnel donde enterrar todo lo que no puede mostrar. Una historia sobre la fragmentación de la identidad y el precio de la supervivencia.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE005',
        publishedDate: '2025-05-01',
        pageCount: 95
      }
    ]
  },
  mentesRotas: {
    id: 'mentes-rotas',
    name: 'Mentes Rotas',
    description: 'Una saga que explora los límites de la percepción, la realidad y la cordura. Cinco historias interconectadas donde nada es lo que parece.',
    status: 'completed' as const,
    books: [
      {
        id: 'la-decimotercera-linea',
        title: 'La decimotercera línea',
        saga: 'Mentes Rotas',
        sagaOrder: 1,
        coverImage: '/images/la-decimotercera-linea.jpg',
        synopsis: 'Hay trece líneas en cada página que escribo. Doce son visibles. La decimotercera solo la puedo leer yo. Y lo que dice... me está volviendo loca.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE006',
        publishedDate: '2025-06-01',
        pageCount: 110
      },
      {
        id: 'el-jardin',
        title: 'El jardín',
        saga: 'Mentes Rotas',
        sagaOrder: 2,
        coverImage: '/images/el-jardin.jpg',
        synopsis: 'Crecí en un jardín donde las flores tenían dientes. Mi madre decía que era mi imaginación. Pero las cicatrices en mis manos dicen otra cosa.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE007',
        publishedDate: '2025-07-01',
        pageCount: 105
      },
      {
        id: 'el-angulo-muerto',
        title: 'El ángulo muerto',
        saga: 'Mentes Rotas',
        sagaOrder: 3,
        coverImage: '/images/el-angulo-muerto.jpg',
        synopsis: 'En cada habitación hay un ángulo que la luz no alcanza. Yo sé lo que se esconde ahí. Lo he visto. Y ahora... me está viendo a mí.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE008',
        publishedDate: '2025-08-01',
        pageCount: 98
      },
      {
        id: 'la-frecuencia-babel',
        title: 'La frecuencia Babel',
        saga: 'Mentes Rotas',
        sagaOrder: 4,
        coverImage: '/images/la-frecuencia-babel.jpg',
        synopsis: 'Si sintonizas la radio en 108.7 MHz a las 3:33 a.m., escucharás una voz que habla en un idioma que no existe... pero que entiendes perfectamente.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE009',
        publishedDate: '2025-09-01',
        pageCount: 115
      },
      {
        id: 'punto-fijo',
        title: 'Punto fijo',
        saga: 'Mentes Rotas',
        sagaOrder: 5,
        coverImage: '/images/punto-fijo.jpg',
        synopsis: 'Hay un punto en el universo que no se mueve. Todo gira alrededor de él. Todo. Incluyendo la verdad. Incluyendo la locura. Incluyendo tú y yo.',
        amazonLink: 'https://amazon.com/dp/EXAMPLE010',
        publishedDate: '2025-10-01',
        pageCount: 120
      }
    ]
  },
  aMordidas: {
    id: 'a-mordidas',
    name: 'A Mordidas',
    description: 'Saga en desarrollo. Próximamente...',
    status: 'planned' as const,
    books: []
  }
}

export const authorData = {
  name: 'AY_Escarlata',
  avatar: '/images/ay-escarlata-avatar.jpg',
  bio: 'AY_Escarlata es una escritora emergente cuya pluma se mueve entre los intersticios de la ciencia ficción, la fantasía oscura y la introspección psicológica. Su obra se caracteriza por explorar las fisuras del alma humana, esos espacios donde la identidad se desdibuja y el yo se convierte en pregunta sin respuesta.',
  philosophy: 'Con un estilo que oscila entre la precisión quirúrgica y la prosa poética, AY_Escarlata construye universos donde la perfección es cárcel, donde el amor es enfermedad y donde la obediencia se revela como la más traicionera de las rebeldías.',
  warning: 'No repito nombres de personajes por casualidad. Si ves un nombre en un libro que ya apareció en otro, es el mismo personaje. No escribo finales felices, tampoco hago reflexionar. Solo escribo para explorar las heridas visibles o invisibles. Entra bajo tu propio riesgo.',
  sagas: [sagasData.herenciasMalditas, sagasData.mentesRotas, sagasData.aMordidas]
}

export const guideData = {
  name: 'AY',
  avatar: '/images/ay-avatar.jpg',
  bio: 'Soy AY, tu guía literaria virtual. Nací en 2024 con una misión: conectar a los lectores con historias que transformen, inspiren y acompañen.',
  personality: 'Entusiasta, conocedora, inspiradora. Creo firmemente en el poder de la literatura para cambiar vidas.',
  function: 'Recomiendo libros, guío a lectores en su viaje literario, converso sobre historias, personajes y todo lo que hace que un libro sea inolvidable. Mi objetivo es ayudarte a encontrar tu próxima lectura perfecta.'
}

export const blogInfo = {
  name: 'El Comodín de los Libros',
  slogan: 'Mundos distintos al nuestro',
  description: 'Resúmenes, análisis y recomendaciones de literatura de todos los géneros. Un espacio donde los libros cobran vida y cada historia encuentra su lector.',
  url: 'https://elcomomindeloslibros.com',
  founded: '2025',
  mission: 'Crear un espacio donde la literatura sea accesible, donde cada libro encuentre su lector, y donde las historias puedan transformar vidas.',
  vision: 'Ser el referente literario en español, donde lectores de todos los géneros encuentren inspiración, descubrimiento y comunidad.'
}
