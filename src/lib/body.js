import { marked } from 'marked'
import { linkify } from './links'

const files = import.meta.glob('../content/*/*.md', { query: '?raw', import: 'default' })
const cache = new Map()
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const key = (a) => `../content/${a.category}/${a.slug}.md`

export function register(article, raw) {
  const toc = []
  const html = linkify(marked.parse(raw.replace(/^---\n[\s\S]*?\n---\n/, '')), article.slug)
    .replace(/\[\^([\w-]+)\]/g, (_, k) => {
      const n = article.sources.indexOf(k) + 1
      return `<sup class="cite"><a href="#source-${n}" aria-label="Source ${n}">[${n}]</a></sup>`
    })
    .replace(/<h2>(.*?)<\/h2>/g, (_, text) => {
      const id = slugify(text)
      toc.push({ id, text: text.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&') })
      return `<h2 id="${id}">${text}</h2>`
    })
  cache.set(article.slug, { html, toc })
}

export const getBody = (slug) => cache.get(slug)
export async function loadBody(article) {
  if (!cache.has(article.slug)) register(article, await files[key(article)]())
  return cache.get(article.slug)
}
