// Exposes article metadata as `virtual:articles`, so article bodies stay out of the main bundle.
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { marked } from 'marked'
import { LINKS, linkify } from '../src/lib/links.js'

const DIR = resolve('src/content')

export function parse(raw, file) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error(`Missing frontmatter: ${file}`)
  const meta = Object.fromEntries(match[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]))
  for (const key of ['title', 'description', 'updated']) if (!meta[key]) throw new Error(`Missing ${key}: ${file}`)
  return { meta, body: match[2] }
}

// Search snippets need more than a one-line summary, so extend it with the article's opening text.
export function metaDescription(description, body) {
  if (description.length >= 110) return description
  const opening = body.replace(/\[\^[\w-]+\]/g, '').split('\n').filter((l) => l.trim() && !l.startsWith('#'))
    .join(' ').replace(/^- | - /g, ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()
  const full = `${description} ${opening}`
  return full.length <= 158 ? full : `${full.slice(0, 157).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '')}…`
}

function readAll() {
  const seen = new Set()
  const links = new Map()
  const articles = readdirSync(DIR, { recursive: true }).filter((f) => f.endsWith('.md')).sort().map((f) => {
    const [category, name] = f.split(/[\\/]/)
    const slug = name.replace(/\.md$/, '')
    if (seen.has(slug)) throw new Error(`Duplicate slug: ${slug}`)
    seen.add(slug)
    const { meta, body } = parse(readFileSync(join(DIR, f), 'utf8'), f)
    links.set(slug, [...linkify(marked.parse(body), slug).matchAll(/href="\/blog\/([\w-]+)"/g)].map((m) => m[1]))
    return {
      slug, category, title: meta.title, excerpt: meta.description, seo: metaDescription(meta.description, body), updated: meta.updated,
      sources: [...new Set([...[...body.matchAll(/\[\^([\w-]+)\]/g)].map((m) => m[1]), ...(meta.sources?.split(/\s+/) ?? [])])], trending: meta.trending === 'true', guide: meta.guide === 'true',
      minutes: Math.max(1, Math.ceil(body.replace(/\[\^[\w-]+\]/g, '').split(/\s+/).length / 200)),
    }
  })
  for (const [, target] of LINKS) if (!seen.has(target)) throw new Error(`Unknown link target: ${target}`)
  // Backlinks: the articles whose text links here.
  return articles.map((a) => ({ ...a, backlinks: articles.filter((b) => links.get(b.slug).includes(a.slug)).map((b) => b.slug) }))
}

export default function content() {
  const id = '\0virtual:articles'
  return {
    name: 'content',
    resolveId: (s) => (s === 'virtual:articles' ? id : undefined),
    load: (s) => (s === id ? `export default ${JSON.stringify(readAll())}` : undefined),
    configureServer(server) {
      const reload = (file) => {
        if (!file.startsWith(DIR)) return
        const mod = server.moduleGraph.getModuleById(id)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reload).on('change', reload).on('unlink', reload)
    },
  }
}
