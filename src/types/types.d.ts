
interface AlternateLink {
  lang: string;
  href: string;
}

interface BlogPost {
  id: number;
  slug: string;
  locale: Lang;
  title: string;
  description: string;
  content: string;
  coverImage: string | null;
  tags: string[];
  published: boolean;
  publishedAt: Date | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}

interface PostInput {
  title: string;
  description: string;
  content: string;
  slug: string;
  coverImage?: string | null;
  tags: string[];
  locale: Lang;
  published: boolean;
}

interface ApiBlogPost {
  slug: string;
  title: string;
  description: string;
  content: string;
  publishedAt: string | number | Date;
  coverImage?: string | null;
  tags?: string[];
  draft?: boolean;
  createdAt?: string | number | Date | null;
  updatedAt?: string | number | Date | null;
}

interface BlogApiLoaderOptions {
  endpoint?: string;
}

interface LayoutProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  publishedDate?: string;
  updatedDate?: string;
  alternateLinks?: AlternateLink[];
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
  instantTransitions?: boolean;
}

interface DashboardLayoutProps {
  title?: string;
  description?: string;
}

interface BlogLayoutPost {
  slug: string;
  title: string;
  description: string;
  coverImage?: string | null;
  tags?: string[];
  publishedAt?: Date | null;
  updatedAt?: Date | null;
  content?: string;
}

interface BlogPostLayoutProps {
  post: BlogLayoutPost;
  alternateLinks?: AlternateLink[];
}

interface DatabasePostContentProps {
  content: string;
}

interface PostFormProps {
  post?: BlogPost;
  lang: Lang;
}

interface SignOutButtonProps {
  label: string;
  class?: string;
  iconOnly?: boolean;
}

interface SidebarProps {
  user?: {
    name?: string | null;
    email?: string | null;
  } | null;
}

interface ButtonProps {
  text: string;
  loadingText?: string;
}

interface SeoProps {
  title: string;
  description: string;
  image?: string;
  canonicalURL?: string;
  type?: 'website' | 'article';
  publishedDate?: string;
  updatedDate?: string;
  author?: string;
  alternateLinks?: AlternateLink[];
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
}

interface InputProps {
  id: string;
  label: string;
  type: 'email' | 'password' | 'text';
  placeholder: string;
  required?: boolean;
  delay?: string;
  autocomplete?: string;
}

interface LoginCardProps {
  class?: string;
}

