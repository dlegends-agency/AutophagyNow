import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ARTICLES, byCategory, guides, trending, minutes } from '../data/articles'
import { CATEGORIES, SITE } from '../data/site'
import { TOOLS } from '../data/tools'
import { DIRECTORY } from '../data/directory'
import HeroBackground from '../components/HeroBackground'
import HeroSearch from '../components/HeroSearch'
import Timeline from '../components/Timeline'
import { ArticleCard, Aurora, Reveal, SectionTitle, Spotlight, ToolCard, categoryOf } from '../components/ui'

export default function Home({ onSearch }) {
  const stats = [[ARTICLES.length, 'articles'], [TOOLS.filter((t) => t.to || t.href).length, 'free tools'], [DIRECTORY.length, 'resources'], [CATEGORIES.length, 'topics']]
  return (
    <>
      <section className="relative overflow-hidden pt-20 pb-16 text-center sm:pt-28">
        <HeroBackground />
        {['🧬', '🥑', '⏱️', '💧'].map((e, i) => (
          <span key={e} aria-hidden style={{ animationDelay: `${-i * 1.7}s` }} className={`absolute hidden animate-float text-4xl lg:block ${['top-24 left-[9%]', 'top-64 left-[15%]', 'top-32 right-[10%]', 'top-72 right-[16%]'][i]}`}>{e}</span>
        ))}
        <div className="container-x relative">
          <p className="animate-rise mx-auto w-fit rounded-full border border-violet-300/60 bg-white/60 px-4 py-1.5 text-xs font-bold text-violet-700 dark:bg-white/5 dark:text-violet-200">{SITE.tagline}</p>
          <h1 className="animate-rise [animation-delay:80ms] mx-auto mt-6 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-7xl">Fast smarter. <span className="text-gradient block">Live healthier.</span></h1>
          <p className="animate-rise [animation-delay:160ms] mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">Clear guides, free tools and trusted resources on health, fasting and autophagy, all in one place.</p>
          <div className="animate-rise relative z-10 [animation-delay:240ms]"><HeroSearch onSearch={onSearch} /></div>
          <p className="mt-4 text-xs text-slate-500">Press ⌘K or Ctrl K to search from any page</p>
          <dl className="mx-auto mt-12 grid max-w-2xl grid-cols-4 gap-2">
            {stats.map(([n, label]) => <div key={label}><dd className="text-3xl font-extrabold">{n}</dd><dt className="text-xs text-slate-500">{label}</dt></div>)}
          </dl>
        </div>
      </section>

      <section className="container-x py-12">
        <SectionTitle eyebrow="Browse" title="Explore by category" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 0.05}>
              <Spotlight as={Link} to={`/category/${c.slug}`} className="p-5">
                <span className={`grid size-12 place-items-center rounded-2xl bg-linear-to-br text-2xl transition group-hover:scale-110 group-hover:-rotate-6 ${c.gradient}`}>{c.emoji}</span>
                <h3 className="mt-4 font-bold">{c.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{c.blurb}</p>
                <p className="mt-3 text-xs font-bold text-violet-600 dark:text-violet-300">{byCategory(c.slug).length} {byCategory(c.slug).length === 1 ? 'article' : 'articles'} →</p>
              </Spotlight>
            </Reveal>
          ))}
          <Reveal delay={0.35} className="col-span-2 lg:col-span-4">
            <Link to="/directory" className="flex h-full flex-col justify-end rounded-3xl bg-linear-to-br from-violet-600 to-pink-500 p-5 text-white transition hover:-translate-y-1">
              <h3 className="font-bold">Health directory</h3><p className="text-sm text-white/80">Browse every article →</p>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-12">
        <SectionTitle eyebrow="Editor’s picks" title="Trending now" to="/blog" link="See all posts" />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal><ArticleCard article={trending[0]} /></Reveal>
          <ol className="card divide-y divide-slate-200 px-6 dark:divide-white/10">
            {trending.slice(1, 6).map((a, i) => (
              <motion.li key={a.slug} whileHover={{ x: 6 }}>
                <Link to={`/blog/${a.slug}`} className="flex gap-4 py-4">
                  <span className="text-gradient text-2xl font-extrabold">0{i + 1}</span>
                  <span><span className="block font-bold">{a.title}</span><span className="text-xs text-slate-500">{categoryOf(a.category).name} · {minutes(a)} min</span></span>
                </Link>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-12">
        <SectionTitle eyebrow="Interactive" title="The fasting timeline" />
        <Reveal><Timeline /></Reveal>
      </section>

      <section className="container-x py-12">
        <SectionTitle eyebrow="Start here" title="Popular guides" to="/blog" link="All articles" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.slice(0, 6).map((a, i) => <Reveal key={a.slug} delay={(i % 3) * 0.08}><ArticleCard article={a} /></Reveal>)}
        </div>
      </section>

      <section className="container-x py-12">
        <SectionTitle eyebrow="100% free to start" title="Free tools & apps" to="/tools" link="All tools" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.slice(0, 6).map((t, i) => <Reveal key={t.slug} delay={(i % 3) * 0.08}><ToolCard tool={t} /></Reveal>)}
        </div>
      </section>

      <section className="container-x pt-12">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-[#140b24] px-7 py-14 text-center text-white">
          <Aurora />
          <div className="relative">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Track your fast with Autophagy FastTrack</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/70">A fasting timer, autophagy estimates, schedules and reminders in one app.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a className="btn btn-primary" href={SITE.appStore} target="_blank" rel="noopener">Download on the App Store</a>
              <a className="btn bg-white text-slate-900" href={SITE.googlePlay} target="_blank" rel="noopener">Get it on Google Play</a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
