import { Hero } from '@/components/hero'
import { FeaturedBooks } from '@/components/featured-books'
import { CategoriesSection } from '@/components/categories-section'
import { AuthorPreview } from '@/components/author-preview'
import { Newsletter } from '@/components/newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedBooks />
      <CategoriesSection />
      <AuthorPreview />
      <Newsletter />
    </>
  )
}
