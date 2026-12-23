import { ARTICLES, byCategory } from '../data/articles'
import { CATEGORIES, SITE } from '../data/site'
import { TOOLS } from '../data/tools'

export const PER_PAGE = 24
export const pageCount = (n) => Math.ceil(n / PER_PAGE)

const page = (path, title, description, extra) => ({ path, title: `${title} | ${SITE.name}`, description, ...extra })
const listing = (base, title, description, count) => [
  page(base, title, description),
  ...Array.from({ length: Math.max(0, pageCount(count) - 1) }, (_, i) => page(`${base}/page/${i + 2}`, `${title}, Page ${i + 2}`, `${description} Page ${i + 2}.`)),
]

export const ROUTES = [
  { path: '/', title: 'AutophagyNow: Fasting, Autophagy & Health Guides', description: 'Plain-language guides on fasting, autophagy, nutrition and sleep, plus a free fasting timer, eating window planner and BMI calculator.' },
  ...listing('/blog', 'Blog: Fasting & Autophagy Articles', 'Browse fasting, autophagy, nutrition and wellness articles by category.', ARTICLES.length),
  ...CATEGORIES.flatMap((c) => listing(`/category/${c.slug}`, `${c.name} Articles`, `${c.blurb} Browse ${byCategory(c.slug).length} plain-language ${c.name.toLowerCase()} articles from ${SITE.name}.`, byCategory(c.slug).length)),
  ...ARTICLES.map((a) => page(`/blog/${a.slug}`, a.title, a.seo, { article: a })),
  page('/tools', 'Free Health & Fasting Tools', 'Free fasting timer, calculators, planners and apps.'),
  ...TOOLS.filter((t) => t.to).map((t) => page(t.to, t.name, `${t.desc} A free tool from ${SITE.name}, with no sign-up needed.`)),
  page('/directory', 'Health Directory: All Articles', 'Every article on health, fasting, autophagy, nutrition, sleep and exercise.'),
  page('/research', 'Research Info', 'Trusted research, nutrition and support resources on fasting, autophagy and health, gathered in one place.'),
  page('/about', 'About & Editorial Policy', `What ${SITE.name} is, how we write and source our fasting and health articles, and what they cannot replace.`),
]
