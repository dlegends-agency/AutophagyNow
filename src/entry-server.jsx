import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { ROUTES } from './lib/routes'
import { SITE, CATEGORIES } from './data/site'
import { ARTICLES } from './data/articles'
import { SOURCES } from './data/sources'
import { register } from './lib/body'

const raw = import.meta.glob('./content/*/*.md', { query: '?raw', import: 'default', eager: true })
for (const a of ARTICLES) register(a, raw[`./content/${a.category}/${a.slug}.md`])
const bad = ARTICLES.flatMap((a) => a.sources.filter((s) => !SOURCES[s]).map((s) => `${a.slug}: ${s}`))
const unknown = ARTICLES.filter((a) => !CATEGORIES.some((c) => c.slug === a.category)).map((a) => a.slug)
if (bad.length || unknown.length) throw new Error(`Unknown sources ${bad} / categories ${unknown}`)

export { ROUTES, SITE, SOURCES }
export const render = (url) => renderToString(<StaticRouter location={url}><App /></StaticRouter>)
