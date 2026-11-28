import { createContentLoader } from 'vitepress'

export interface BlogPost {
  title: string
  url: string
  date: {
    time: number
    string: string
  }
  description: string
  cover?: string
  tags: string[]
}

declare const data: BlogPost[]
export { data }

function formatDate(raw: string | Date): BlogPost['date'] {
  const date = raw instanceof Date ? raw : new Date(`${raw}T12:00:00Z`)
  return {
    time: +date,
    string: date.toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }),
  }
}

export default createContentLoader('blog/*.md', {
  transform(raw): BlogPost[] {
    return raw
      .filter((page) => page.url !== '/blog/' && page.url !== '/blog/index')
      .map(({ url, frontmatter }) => ({
        title: frontmatter.title ?? '',
        url,
        description: frontmatter.description ?? '',
        cover: frontmatter.cover,
        tags: Array.isArray(frontmatter.tags)
          ? frontmatter.tags
          : typeof frontmatter.tags === 'string'
            ? frontmatter.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
            : [],
        date: formatDate(frontmatter.date ?? '2026-11-28'),
      }))
      .sort((a, b) => b.date.time - a.date.time)
  },
})
