import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPublishedPosts } from '@lib/posts';

export const prerender = false;

const escapeXml = (value: string) =>
  value.replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&apos;',
    '"': '&quot;',
  })[char]!);

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL('https://arauzkj.dev')).origin;
  const paths = ['/es/', '/en/', '/es/blog', '/en/blog', '/es/projects', '/en/projects'];

  const markdownPosts = await getCollection('blog', ({ data }) => !data.draft);
  for (const post of markdownPosts) {
    const [lang, slug] = post.id.split('/');
    if (lang === 'es' || lang === 'en') paths.push(`/${lang}/blog/${slug}`);
  }

  const databasePosts = await getPublishedPosts();
  for (const post of databasePosts) {
    paths.push(`/${post.locale}/blog/${post.slug}`);
  }

  const urls = [...new Set(paths)].map((path) =>
    `  <url><loc>${escapeXml(new URL(path, origin).href)}</loc></url>`
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
