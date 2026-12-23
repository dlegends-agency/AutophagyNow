import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const { render, ROUTES, SITE, SOURCES } = await import('../dist-ssr/entry-server.js')
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
// The host serves pages with a trailing slash, so canonical and sitemap addresses use it to avoid redirects.
const abs = (path) => `${SITE.url}${/\.\w+$/.test(path) ? path : path.replace(/\/?$/, '/')}`

// Absolute URLs need SITE.url, so URL-based tags are left out until it is set.
const IMAGE_ALT = `${SITE.name}: guides and free tools on health, fasting and autophagy`
const head = ({ path, title, description, article }) => {
  const tags = [
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:type" content="${article ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    '<meta property="og:locale" content="en_US" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  ]
  // Without a domain the image path stays relative; social networks need the absolute form.
  const image = abs('/og.png')
  tags.push(
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(IMAGE_ALT)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  )
  if (SITE.url) tags.push(`<link rel="canonical" href="${abs(path)}" />`, `<meta property="og:url" content="${abs(path)}" />`)
  const org = { '@type': 'Organization', name: SITE.name, ...(SITE.url && { url: SITE.url, logo: abs('/favicon.svg') }), sameAs: SITE.social.map(([, url]) => url) }
  if (path === '/') {
    const site = [{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, description, publisher: org, ...(SITE.url && { url: SITE.url }) }]
    tags.push(`<script type="application/ld+json">${JSON.stringify(site).replace(/</g, '\\u003c')}</script>`)
  }
  if (article) {
    tags.push(`<meta property="article:modified_time" content="${article.updated}" />`)
    const data = [{
      '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.seo,
      dateModified: article.updated, image, author: org, publisher: org, ...(SITE.url && { mainEntityOfPage: abs(path) }),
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

// Plain-text versions of the site for AI assistants (see llmstxt.org).
const NOTE = 'Articles are general education, drafted with AI assistance and not yet reviewed by a medical professional. They are not medical advice.'
const articles = ROUTES.filter((r) => r.article)
const groups = [...new Set(articles.map((r) => r.article.category))]
const intro = [`# ${SITE.name}`, '', `> ${ROUTES[0].description}`, '', NOTE, '', `Main app site: ${SITE.main}`, '']
const summary = [...intro, '## Key pages', ...ROUTES.filter((r) => ['/tools', '/directory', '/research', '/about'].includes(r.path)).map((r) => `- [${r.title.split(' | ')[0]}](${abs(r.path)}): ${r.description}`), `- [Full text of every article](${abs('/llms-full.txt')})`]
const full = [...intro]
for (const group of groups) {
  summary.push('', `## ${group}`)
  for (const { path, description, article } of articles.filter((r) => r.article.category === group)) {
    summary.push(`- [${article.title}](${abs(path)}): ${description}`)
    const raw = readFileSync(`src/content/${group}/${article.slug}.md`, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '').trim()
    const body = raw.replace(/\[\^([\w-]+)\]/g, (_, key) => `[${article.sources.indexOf(key) + 1}]`).replace(/^(#+) /gm, '##$1 ')
    const sources = article.sources.map((key, i) => `[${i + 1}] ${SOURCES[key].title}: ${SOURCES[key].url}`)
    full.push(`## ${article.title}`, `URL: ${abs(path)}`, `Category: ${group} | Updated: ${article.updated}`, '', body, '', ...(sources.length ? ['Sources:', ...sources, ''] : []))
  }
}
writeFileSync('dist/llms.txt', `${summary.join('\n')}\n`)
writeFileSync('dist/llms-full.txt', `${full.join('\n')}\n`)
if (!SITE.url) console.warn('No site address set: sitemap.xml and canonical tags were skipped. See src/data/site.js.')
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${ROUTES.length} pages`)
