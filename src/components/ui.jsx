import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, CalendarDays, Clock, Dna, ListChecks, Salad, Scale, Smartphone, Timer, Wrench } from 'lucide-react'
import { CATEGORIES } from '../data/site'
import { minutes } from '../data/articles'

const ICONS = { CalendarDays, Clock, Dna, ListChecks, Salad, Scale, Smartphone, Timer }
export const categoryOf = (slug) => CATEGORIES.find((c) => c.slug === slug)

export function Reveal({ children, delay = 0, className }) {
  const server = typeof window === 'undefined'
  return (
    <motion.div className={className} initial={server ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  )
}

// Card with a soft light that follows the pointer.
export function Spotlight({ as: Tag = 'div', className = '', children, ...props }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <Tag onMouseMove={move} className={`group card relative block h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-2xl hover:shadow-violet-500/10 ${className}`} {...props}>
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 bg-[radial-gradient(300px_circle_at_var(--x)_var(--y),rgba(139,92,246,0.13),transparent_70%)]" />
      {children}
    </Tag>
  )
}

export function Cover({ category, className = '' }) {
  const c = categoryOf(category)
  return (
    <div className={`relative overflow-hidden bg-linear-to-br ${c.gradient} ${className}`}>
      <div className="absolute -top-10 -right-8 size-40 rounded-full border-[18px] border-white/15 transition duration-700 group-hover:scale-125" />
      <div className="absolute -bottom-12 left-6 size-28 rounded-full bg-white/15 transition duration-700 group-hover:translate-x-8" />
      <span className="absolute inset-0 grid place-items-center text-5xl drop-shadow-lg transition duration-500 group-hover:scale-125">{c.emoji}</span>
    </div>
  )
}

export function ArticleCard({ article }) {
  return (
    <Spotlight as={Link} to={`/blog/${article.slug}`}>
      <Cover category={article.category} className="h-40" />
      <div className="p-6">
        <p className="text-xs font-bold tracking-widest text-violet-600 uppercase dark:text-violet-300">{categoryOf(article.category).name} · {minutes(article)} min</p>
        <h3 className="mt-3 text-lg leading-snug font-bold">{article.title}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{article.excerpt}</p>
      </div>
    </Spotlight>
  )
}

export function ToolCard({ tool }) {
  const Icon = ICONS[tool.icon] ?? Wrench
  const live = tool.to || tool.href
  const props = tool.to ? { as: Link, to: tool.to } : tool.href ? { as: 'a', href: tool.href, target: '_blank', rel: 'noopener' } : {}
  return (
    <Spotlight {...props} className={`p-6 ${live ? '' : 'opacity-70'}`}>
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-violet-600 to-pink-500 text-white transition group-hover:rotate-6 group-hover:scale-110"><Icon size={22} /></span>
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">{live ? tool.group : 'Coming soon'}</span>
      </div>
      <h3 className="mt-5 text-lg font-bold">{tool.name}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{tool.desc}</p>
      {live && <p className="mt-4 flex items-center gap-1 text-sm font-semibold text-violet-600 dark:text-violet-300">Open <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></p>}
    </Spotlight>
  )
}

export function SectionTitle({ eyebrow, title, to, link }) {
  return (
    <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-bold tracking-[0.25em] text-violet-600 uppercase dark:text-violet-300">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {to && <Link to={to} className="text-sm font-bold text-violet-600 hover:underline dark:text-violet-300">{link} →</Link>}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 py-16 dark:border-white/10">
      <Aurora />
      <div className="container-x relative">
        <p className="text-xs font-bold tracking-[0.25em] text-violet-600 uppercase dark:text-violet-300">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{text}</p>}
        {children}
      </div>
    </section>
  )
}

export const Aurora = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 left-[5%] size-[30rem] animate-aurora rounded-full bg-violet-400/25 blur-3xl dark:bg-violet-600/25" />
    <div className="absolute -top-20 right-[5%] size-[26rem] animate-aurora rounded-full bg-pink-400/20 blur-3xl [animation-delay:-6s] dark:bg-pink-600/20" />
  </div>
)
