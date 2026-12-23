import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ARTICLES } from '../data/articles'
import { CATEGORIES } from '../data/site'
import { ArticleCard, PageHero } from '../components/ui'

const STEP = 16

// One from each category in turn, so the first screen isn't all one topic.
const groups = CATEGORIES.map((c) => ARTICLES.filter((a) => a.category === c.slug))
const MIXED = Array.from({ length: Math.max(...groups.map((g) => g.length)) }, (_, i) => groups.flatMap((g) => g[i] ?? [])).flat()

export default function Directory() {
  const [category, setCategory] = useState('')
  const [q, setQ] = useState('')
  const [count, setCount] = useState(STEP)
  const sentinel = useRef(null)
  const matches = MIXED.filter((a) => (!category || a.category === category) && `${a.title} ${a.excerpt}`.toLowerCase().includes(q.toLowerCase()))
  const more = count < matches.length

  // Re-observe after each batch, so a tall screen keeps filling until the sentinel is out of view.
  useEffect(() => {
    if (!more) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setCount((c) => c + STEP), { rootMargin: '600px' })
    observer.observe(sentinel.current)
    return () => observer.disconnect()
  }, [more, count])

  const pick = (slug) => { setCategory(slug); setCount(STEP) }

  return (
    <>
      <PageHero eyebrow="Health directory" title="Every article, in one place" text={`Browse all ${ARTICLES.length} articles on health, fasting and autophagy.`}>
        <input className="field mt-8 max-w-lg" value={q} onChange={(e) => { setQ(e.target.value); setCount(STEP) }} placeholder="Search all articles…" aria-label="Search all articles" />
        <div className="mt-4 flex flex-wrap gap-2">
          {[{ slug: '', name: 'All' }, ...CATEGORIES].map((c) => (
            <button key={c.name} onClick={() => pick(c.slug)} aria-pressed={c.slug === category} className={`btn !px-4 !py-2 ${c.slug === category ? 'btn-primary' : 'btn-ghost'}`}>{c.name}</button>
          ))}
        </div>
      </PageHero>
      <div className="container-x pt-10">
        <p className="mb-5 text-sm text-slate-500" aria-live="polite">Showing {Math.min(count, matches.length)} of {matches.length}</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {matches.slice(0, count).map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        {!matches.length && <p className="text-slate-500">No articles match.</p>}
        {more && (
          <div ref={sentinel} className="mt-10 text-center">
            <button className="btn btn-ghost" onClick={() => setCount((c) => c + STEP)}>Load more</button>
          </div>
        )}
        {/* Numbered pages give search engines a crawlable path to every article. */}
        <p className="mt-8 text-center text-sm"><Link className="text-violet-600 hover:underline dark:text-violet-300" to="/blog">Browse by numbered pages</Link></p>
      </div>
    </>
  )
}
