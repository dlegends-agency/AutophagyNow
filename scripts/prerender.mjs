import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const { render, ROUTES, SITE } = await import('../dist-ssr/entry-server.js')
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const abs = (path) => `${SITE.url}${path}`

// Absolute URLs need SITE.url, so URL-based tags are left out until it is set.
const head = ({ path, title, description, article }) => {
  const tags = [
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:type" content="${article ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    '<meta name="twitter:card" content="summary" />',
  ]
  if (SITE.url) tags.push(`<link rel="canonical" href="${abs(path)}" />`, `<meta property="og:url" content="${abs(path)}" />`)
  if (article) {
    const org = { '@type': 'Organization', name: SITE.name, ...(SITE.url && { url: SITE.url }) }
    const data = [{
      '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.excerpt,
      dateModified: article.updated, author: org, publisher: org, ...(SITE.url && { mainEntityOfPage: abs(path) }),
    }]
    if (SITE.url) data.push({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ['Blog', '/blog'], [article.category, `/category/${article.category}`], [article.title, path]]
        .map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })),
    })
    tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.map((t) => `  ${t}\n`).join('')
}

const write = (file, route) => {
  const html = template
    .replace(/<title>.*<\/title>/, () => `<title>${esc(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, p) => p + esc(route.description))
    .replace('</head>', () => `${head(route)}</head>`)
    .replace('<!--app-->', () => render(route.path))
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

for (const r of ROUTES) write(join('dist', r.path, 'index.html'), r)
write('dist/404.html', { path: '/404', title: `Page not found | ${SITE.name}`, description: 'Page not found.' })
if (SITE.url) {
  const urls = ROUTES.map((r) => `<url><loc>${abs(r.path)}</loc>${r.article ? `<lastmod>${r.article.updated}</lastmod>` : ''}</url>`).join('')
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
}
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${SITE.url ? `Sitemap: ${abs('/sitemap.xml')}\n` : ''}`)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${ROUTES.length} pages`)
