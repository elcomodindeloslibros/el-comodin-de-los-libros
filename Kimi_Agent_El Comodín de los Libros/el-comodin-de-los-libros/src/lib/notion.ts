import { Client } from '@notionhq/client'
import { BookEntry, NotionPage } from '@/types'

// Initialize Notion client
const notion = new Client({
  auth: process.env.NOTION_API_TOKEN,
})

const databaseId = process.env.NOTION_DATABASE_ID

// Helper function to extract text from rich_text array
function extractRichText(richText: any[]): string {
  if (!richText || richText.length === 0) return ''
  return richText.map((text: any) => text.plain_text || '').join('')
}

// Helper function to extract file URL
function extractFileUrl(files: any[]): string {
  if (!files || files.length === 0) return ''
  const file = files[0]
  return file.file?.url || file.external?.url || ''
}

// Transform Notion page to BookEntry
export function transformNotionPage(page: any): BookEntry {
  const properties = page.properties

  return {
    id: page.id,
    title: extractRichText(properties.Título?.title || []),
    author: extractRichText(properties.Autor?.rich_text || []),
    category: properties.Categoría?.select?.name || 'Sin categoría',
    coverImage: extractFileUrl(properties['Imagen de portada']?.files || []),
    content: extractRichText(properties['Texto del resumen']?.rich_text || []),
    isMyBook: properties['¿Es mi libro?']?.checkbox || false,
    amazonLink: properties['Enlace de Amazon']?.url || undefined,
    publishedDate: properties['Fecha de publicación']?.date?.start || new Date().toISOString(),
    tags: properties.Etiquetas?.multi_select?.map((tag: any) => tag.name) || [],
    slug: properties.Slug?.formula?.string || extractRichText(properties.Título?.title || []).toLowerCase().replace(/\s+/g, '-'),
    excerpt: extractRichText(properties.Resumen?.rich_text || []),
  }
}

// Get all entries from Notion database
export async function getAllEntries(): Promise<BookEntry[]> {
  if (!databaseId) {
    console.warn('NOTION_DATABASE_ID not set, returning sample data')
    return getSampleEntries()
  }

  try {
    const response = await notion.databases.query({
      database_id: databaseId,
      sorts: [
        {
          property: 'Fecha de publicación',
          direction: 'descending',
        },
      ],
    })

    return response.results.map(transformNotionPage)
  } catch (error) {
    console.error('Error fetching from Notion:', error)
    return getSampleEntries()
  }
}

// Get entry by slug
export async function getEntryBySlug(slug: string): Promise<BookEntry | null> {
  if (!databaseId) {
    return getSampleEntries().find(entry => entry.slug === slug) || null
  }

  try {
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        formula: {
          string_equals: {
            property: 'Slug',
            value: slug,
          },
        },
      },
    })

    if (response.results.length === 0) return null
    return transformNotionPage(response.results[0])
  } catch (error) {
    console.error('Error fetching entry by slug:', error)
    return getSampleEntries().find(entry => entry.slug === slug) || null
  }
}

// Get entries by category
export async function getEntriesByCategory(category: string): Promise<BookEntry[]> {
  const allEntries = await getAllEntries()
  return allEntries.filter(entry => 
    entry.category.toLowerCase().replace(/\s+/g, '-') === category.toLowerCase()
  )
}

// Get related entries
export async function getRelatedEntries(currentId: string, category: string, limit: number = 3): Promise<BookEntry[]> {
  const allEntries = await getAllEntries()
  return allEntries
    .filter(entry => entry.id !== currentId && entry.category === category)
    .slice(0, limit)
}

// Search entries
export async function searchEntries(query: string): Promise<BookEntry[]> {
  const allEntries = await getAllEntries()
  const lowerQuery = query.toLowerCase()
  
  return allEntries.filter(entry =>
    entry.title.toLowerCase().includes(lowerQuery) ||
    entry.author.toLowerCase().includes(lowerQuery) ||
    entry.content.toLowerCase().includes(lowerQuery) ||
    entry.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}

// Sample data for development/fallback
function getSampleEntries(): BookEntry[] {
  return [
    {
      id: '1',
      title: 'Brillar sin ser amada',
      author: 'AY_Escarlata',
      category: 'Libros de AY_Escarlata',
      coverImage: '/images/brillar-sin-ser-amada.jpg',
      content: 'Jana Blakmon nació en una familia donde el oro llegó como herencia desde el minuto cero...',
      isMyBook: true,
      amazonLink: 'https://amazon.com/dp/EXAMPLE001',
      publishedDate: '2025-01-15',
      tags: ['Herencias Malditas', 'Drama', 'Psicológico'],
      slug: 'brillar-sin-ser-amada',
      excerpt: 'Una historia sobre aprender a brillar sin que nadie te enseñe a arder.',
    },
    {
      id: '2',
      title: 'Dune',
      author: 'Frank Herbert',
      category: 'Ciencia Ficción',
      coverImage: '/images/dune.jpg',
      content: 'En el desierto planeta Arrakis, Paul Atreides debe enfrentar su destino...',
      isMyBook: false,
      publishedDate: '2025-01-10',
      tags: ['Clásico', 'Space Opera', 'Política'],
      slug: 'dune-frank-herbert',
      excerpt: 'La épica historia de Paul Atreides en el desierto planeta Arrakis.',
    },
    {
      id: '3',
      title: 'Cien años de soledad',
      author: 'Gabriel García Márquez',
      category: 'Novela Romántica',
      coverImage: '/images/cien-anos.jpg',
      content: 'Muchos años después, frente al pelotón de fusilamiento...',
      isMyBook: false,
      publishedDate: '2025-01-05',
      tags: ['Realismo Mágico', 'Clásico', 'Literatura Latinoamericana'],
      slug: 'cien-anos-de-soledad',
      excerpt: 'La historia épica de la familia Buendía en Macondo.',
    },
  ]
}

// Get categories with count
export async function getCategoriesWithCount() {
  const allEntries = await getAllEntries()
  const { categoriesList } = await import('./utils')
  
  return categoriesList.map(cat => ({
    ...cat,
    count: allEntries.filter(entry => 
      entry.category.toLowerCase().replace(/\s+/g, '-') === cat.slug
    ).length
  }))
}

export { notion }
