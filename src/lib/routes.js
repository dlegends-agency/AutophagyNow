import { ARTICLES, byCategory } from '../data/articles'
import { CATEGORIES, SITE } from '../data/site'
import { TOOLS } from '../data/tools'

export const PER_PAGE = 24
export const pageCount = (n) => Math.ceil(n / PER_PAGE)

const page = (path, title, description, extra) => ({ path, title: `${title} | ${SITE.name}`, description, ...extra })
const listing = (base, title, description, count) => [
  page(base, title, description),
  ...Array.from({ length: Math.max(0, pageCount(count) - 1) }, (_, i) => page(`${base}/page/${i + 2}`, `${title}, Page ${i + 2}`, description)),
]

export const ROUTES = [
  { path: '/', title: `${SITE.name} — Health, Fasting & Autophagy Directory`, description: 'Guides, articles, free tools and trusted resources on health, fasting and autophagy.' },
  ...listing('/blog', 'Blog: Fasting & Autophagy Articles', 'Browse fasting, autophagy, nutrition and wellness articles by category.', ARTICLES.length),
  ...CATEGORIES.flatMap((c) => listing(`/category/${c.slug}`, `${c.name} Articles`, c.blurb, byCategory(c.slug).length)),
  ...ARTICLES.map((a) => page(`/blog/${a.slug}`, a.title, a.excerpt, { article: a })),
  page('/tools', 'Free Health & Fasting Tools', 'Free fasting timer, calculators, planners and apps.'),
  ...TOOLS.filter((t) => t.to).map((t) => page(t.to, t.name, t.desc)),
  page('/directory', 'Health Directory: All Articles', 'Every article on health, fasting, autophagy, nutrition, sleep and exercise.'),
  page('/research', 'Research Info', 'Trusted research, nutrition and support resources.'),
  page('/about', 'About & Editorial Policy', `What ${SITE.name} is and how we write and source articles.`),
]
