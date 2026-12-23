import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PER_PAGE, pageCount } from '../lib/routes'
import { ARTICLES, byCategory, guides, trending } from '../data/articles'
import { CATEGORIES } from '../data/site'
import { ArticleCard, PageHero, Reveal, categoryOf } from '../components/ui'
import { NotFound } from './Other'

const Chips = ({ current }) => (
  <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
    {[{ slug: '', name: 'All' }, ...CATEGORIES].map((c) => (
      <Link key={c.name} to={c.slug ? `/category/${c.slug}` : '/blog'} className={`btn !px-4 !py-2 ${current === c.slug ? 'btn-primary' : 'btn-ghost'}`}>{c.name}</Link>
    ))}
  </nav>
)

const List = ({ title, items }) => (
  <div className="card p-6">
    <h2 className="mb-3 text-xs font-bold tracking-widest text-slate-500 uppercase">{title}</h2>
    {items.map((a) => <Link key={a.slug} to={`/blog/${a.slug}`} className="block py-2 text-sm font-semibold hover:text-violet-600">{a.title}</Link>)}
  </div>
)

const Pager = ({ base, page, total }) => total > 1 && (
  <nav aria-label="Pages" className="mt-10 flex flex-wrap justify-center gap-2">
    {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
      <Link key={n} to={n === 1 ? base : `${base}/page/${n}`} aria-current={n === page ? 'page' : undefined} className={`btn !px-4 !py-2 ${n === page ? 'btn-primary' : 'btn-ghost'}`}>{n}</Link>
    ))}
  </nav>
)

function Listing({ articles, current, page }) {
  const [filter, setFilter] = useState('')
  const matches = articles.filter((a) => `${a.title} ${a.excerpt}`.toLowerCase().includes(filter.toLowerCase()))
  const shown = filter ? matches.slice(0, 60) : matches.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  return (
    <div className="container-x grid gap-8 pt-10 lg:grid-cols-[1fr_20rem]">
      <div>
        <input className="field mb-6" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter these articles…" aria-label="Filter articles" />
        <div className="grid gap-6 sm:grid-cols-2">
          {shown.map((a, i) => <Reveal key={`${current}-${a.slug}`} delay={(i % 2) * 0.08}><ArticleCard article={a} /></Reveal>)}
        </div>
        {!shown.length && <p className="text-slate-500">{filter ? `No articles match “${filter}”.` : 'No articles on this page.'}</p>}
        {!filter && <Pager base={current ? `/category/${current}` : '/blog'} page={page} total={pageCount(articles.length)} />}
      </div>
      <aside className="space-y-6">
        <List title="Trending now" items={trending.slice(0, 5)} />
        <List title="Guides" items={guides} />
      </aside>
    </div>
  )
}

export function Blog() {
  const page = Number(useParams().page ?? 1)
  return (
    <>
      <PageHero eyebrow="Blog directory" title="Articles on fasting, autophagy and health" text={`${ARTICLES.length} plain-language reads, organised by topic.`}><Chips current="" /></PageHero>
      <Listing key={page} articles={ARTICLES} current="" page={page} />
    </>
  )
}

export function Category() {
  const { slug, page = 1 } = useParams()
  const c = categoryOf(slug)
  if (!c) return <NotFound />
  return (
    <>
      <PageHero eyebrow="Category" title={`${c.emoji} ${c.name}`} text={c.blurb}><Chips current={slug} /></PageHero>
      <Listing key={`${slug}-${page}`} articles={byCategory(slug)} current={slug} page={Number(page)} />
    </>
  )
}
