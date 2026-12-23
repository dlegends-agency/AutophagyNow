import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll } from 'motion/react'
import { ARTICLES, byCategory } from '../data/articles'
import { SITE } from '../data/site'
import { SOURCES } from '../data/sources'
import { getBody, loadBody } from '../lib/body'
import { ArticleCard, Cover, categoryOf } from '../components/ui'
import { NotFound } from './Other'

export const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })

// Makes it easy for other sites to credit a page, which is how outside backlinks are earned.
function LinkToThis({ article }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    const url = `${SITE.url || window.location.origin}/blog/${article.slug}`
    navigator.clipboard.writeText(`<a href="${url}">${article.title}</a> (${SITE.name})`).then(() => setCopied(true), () => {})
  }
  return (
    <section className="card mt-12 flex flex-wrap items-center justify-between gap-4 p-5">
      <p className="text-sm">Found this useful? Cite or link to it on your site.</p>
      <button type="button" onClick={copy} className="btn border border-violet-300 text-violet-700 dark:text-violet-300">{copied ? 'Copied' : 'Copy link'}</button>
    </section>
  )
}

export default function Article() {
  const { slug } = useParams()
  const { scrollYProgress } = useScroll()
  const article = ARTICLES.find((a) => a.slug === slug)
  const [, setLoaded] = useState('')
  const [failed, setFailed] = useState('')
  const body = article && getBody(slug)

  useEffect(() => {
    if (article) loadBody(article).then(() => setLoaded(article.slug), () => setFailed(article.slug))
  }, [article])

  if (!article) return <NotFound />
  const category = categoryOf(article.category)
  const siblings = byCategory(article.category)
  const at = siblings.indexOf(article)
  // Rotate through the category so every article gets internal links, not just the first few.
  const related = [1, 2, 3].map((n) => siblings[(at + n) % siblings.length]).filter((a, i, all) => a !== article && all.indexOf(a) === i)

  return (
    <>
      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-linear-to-r from-violet-600 to-pink-500" />
      <div className="container-x grid gap-12 pt-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / <Link to={`/category/${category.slug}`}>{category.name}</Link></nav>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{article.excerpt}</p>
          <p className="mt-4 text-sm text-slate-500">{SITE.name} Editorial · Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time> · {article.minutes} min read</p>
          <Cover category={article.category} className="group mt-8 h-56 rounded-3xl sm:h-72" />
          {body ? <div className="prose-article" dangerouslySetInnerHTML={{ __html: body.html }} />
            : <p className="mt-10 text-slate-500">{failed === slug ? 'This article could not be loaded. Please refresh the page.' : 'Loading…'}</p>}
          {article.backlinks.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-3 text-lg font-bold">Articles that link here</h2>
              <ul className="flex flex-wrap gap-2 text-sm">
                {article.backlinks.slice(0, 12).map((s) => <li key={s}><Link className="block rounded-full border border-slate-200 px-3 py-1.5 hover:border-violet-400 hover:text-violet-600 dark:border-white/10" to={`/blog/${s}`}>{ARTICLES.find((a) => a.slug === s).title}</Link></li>)}
              </ul>
            </section>
          )}
          <LinkToThis article={article} />
          {article.sources.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-3 text-lg font-bold">Sources and further reading</h2>
              <ol className="list-decimal space-y-2 pl-5 text-sm">
                {article.sources.map((k, i) => <li key={k} id={`source-${i + 1}`} className="scroll-mt-24"><a className="text-violet-600 hover:underline dark:text-violet-300" href={SOURCES[k].url} target="_blank" rel="noopener">{SOURCES[k].title}</a></li>)}
              </ol>
            </section>
          )}
          <p className="mt-10 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
            This article is general education, not medical advice. Speak to a qualified clinician before changing how you eat, especially if you have a health condition or take medication.
          </p>
        </article>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {body && (
            <div className="card p-6">
              <p className="mb-3 text-xs font-bold tracking-widest text-slate-500 uppercase">On this page</p>
              {body.toc.map((h) => <a key={h.id} href={`#${h.id}`} className="block py-1.5 text-sm hover:text-violet-600">{h.text}</a>)}
            </div>
          )}
          <div className="rounded-3xl bg-linear-to-br from-violet-600 to-pink-500 p-6 text-white">
            <p className="font-bold">Time your next fast</p>
            <p className="mt-1 text-sm text-white/80">Try Autophagy FastTrack.</p>
            <a href={SITE.main} className="btn mt-4 bg-white text-violet-700">Get the app</a>
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <div className="container-x mt-20">
          <h2 className="mb-6 text-2xl font-extrabold">Keep reading</h2>
          <div className="grid gap-6 md:grid-cols-3">{related.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        </div>
      )}
    </>
  )
}
