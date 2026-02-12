export interface BookEntry {
  id: string;
  title: string;
  author: string;
  category: string;
  coverImage: string;
  content: string;
  isMyBook: boolean;
  amazonLink?: string;
  publishedDate: string;
  tags: string[];
  slug: string;
  excerpt?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  count?: number;
}

export interface Saga {
  id: string;
  name: string;
  description: string;
  books: Book[];
  status: 'completed' | 'ongoing' | 'planned';
}

export interface Book {
  id: string;
  title: string;
  saga: string;
  sagaOrder: number;
  coverImage: string;
  synopsis: string;
  amazonLink: string;
  publishedDate?: string;
  pageCount?: number;
}

export interface Author {
  name: string;
  avatar: string;
  bio: string;
  philosophy: string;
  warning: string;
  sagas: Saga[];
}

export interface Guide {
  name: string;
  avatar: string;
  bio: string;
  personality: string;
  function: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

export interface NotionPage {
  id: string;
  properties: {
    title: { title: { plain_text: string }[] };
    author: { rich_text: { plain_text: string }[] };
    category: { select: { name: string } };
    coverImage: { files: { file?: { url: string }, external?: { url: string } }[] };
    content: { rich_text: { plain_text: string }[] };
    isMyBook: { checkbox: boolean };
    amazonLink: { url: string | null };
    publishedDate: { date: { start: string } };
    tags: { multi_select: { name: string }[] };
    slug: { formula: { string: string } };
  };
}

export interface SearchFilters {
  category?: string;
  query?: string;
  tags?: string[];
  isMyBook?: boolean;
}
