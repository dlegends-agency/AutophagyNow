import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, ChevronRight, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { CATEGORIES, SITE } from '../data/site'
import { guides, trending } from '../data/articles'
import { TOOLS } from '../data/tools'

export const Logo = () => (
  <Link to="/" className="flex items-center gap-2 text-lg font-extrabold">
    <img src="/favicon.svg" alt="" width="32" height="32" />
    <span>Autophagy<span className="text-gradient">Now</span></span>
  </Link>
)

const Label = ({ children }) => <p className="mb-3 text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">{children}</p>
const item = 'block rounded-lg px-2 py-1.5 -mx-2 text-[15px] transition hover:translate-x-1 hover:text-violet-600 dark:hover:text-violet-300'

function BlogMenu() {
  return (
    <>
      <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-white/10">
        <div className="p-7">
          <Label>Categories</Label>
          <div className="grid grid-cols-2 gap-x-4">{CATEGORIES.map((c) => <Link key={c.slug} className={`${item} !text-sm`} to={`/category/${c.slug}`}>{c.name}</Link>)}</div>
        </div>
        <div className="p-7">
          <Label>Guides</Label>
          {guides.slice(0, 7).map((g) => <Link key={g.slug} className={`${item} truncate`} to={`/blog/${g.slug}`} title={g.title}>{g.title.split(': ')[0]}</Link>)}
        </div>
        <div className="p-7">
          <Label>Trending now</Label>
          {trending.slice(0, 4).map((t) => (
            <Link key={t.slug} to={`/blog/${t.slug}`} className="mb-3 flex gap-2 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-300">
              <ChevronRight size={16} className="mt-0.5 shrink-0" /><span className="line-clamp-2">{t.title}</span>
            </Link>
          ))}
          <Link to="/blog" className="text-xs font-bold tracking-widest uppercase">See all posts →</Link>
        </div>
      </div>
      <a href={SITE.main} className="block border-t border-slate-200 bg-slate-50 px-7 py-4 text-xs font-bold tracking-widest uppercase hover:text-violet-600 dark:border-white/10 dark:bg-white/5">Get the Autophagy FastTrack app →</a>
    </>
  )
}

function ToolsMenu() {
  return (
    <div className="grid grid-cols-2 gap-2 p-5">
      {TOOLS.filter((t) => t.to || t.href).map((t) => {
        const Tag = t.to ? Link : 'a'
        return (
          <Tag key={t.slug} {...(t.to ? { to: t.to } : { href: t.href, target: '_blank', rel: 'noopener' })} className="rounded-2xl p-4 hover:bg-violet-50 dark:hover:bg-white/5">
            <p className="text-sm font-bold">{t.name}</p>
            <p className="mt-1 line-clamp-2 text-xs text-slate-500">{t.desc}</p>
          </Tag>
        )
      })}
    </div>
  )
}

const LINKS = [
  { to: '/blog', label: 'Blog', menu: BlogMenu, width: 'w-[60rem]' },
  { to: '/tools', label: 'Free Tools', menu: ToolsMenu, width: 'w-[34rem]' },
  { to: '/directory', label: 'Directory' },
  { to: '/research', label: 'Research Info' },
  { to: '/about', label: 'About' },
]

export default function Header({ onSearch }) {
  const [menu, setMenu] = useState(null)
  const [mobile, setMobile] = useState(false)
  const [dark, setDark] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])
  useEffect(() => { setMenu(null); setMobile(false) }, [pathname])

  const toggleTheme = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.theme = next ? 'dark' : 'light' } catch { /* storage blocked */ }
    setDark(next)
  }
  const active = LINKS.find((l) => l.label === menu)
  const icon = 'grid size-10 place-items-center rounded-full hover:bg-slate-100 dark:hover:bg-white/10'

  return (
    <header onMouseLeave={() => setMenu(null)} onKeyDown={(e) => e.key === 'Escape' && setMenu(null)} className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0612]/85">
      <div className="container-x relative flex h-18 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} onMouseEnter={() => setMenu(l.menu ? l.label : null)} onFocus={() => setMenu(l.menu ? l.label : null)}
              onClick={() => setMenu(null)} aria-expanded={l.menu ? menu === l.label : undefined}
              className={({ isActive }) => `flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold hover:text-violet-600 ${isActive ? 'text-violet-600 dark:text-violet-300' : ''}`}>
              {l.label}{l.menu && <ChevronDown size={15} className={`transition ${menu === l.label ? 'rotate-180' : ''}`} />}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button className={icon} onClick={() => onSearch()} aria-label="Search"><Search size={19} /></button>
          <button className={icon} onClick={toggleTheme} aria-label="Toggle dark mode">{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
          <a href={SITE.main} className="btn btn-primary ml-2 hidden !px-5 !py-2.5 sm:inline-flex">Get the app</a>
          <button className={`${icon} lg:hidden`} onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile}>{mobile ? <X /> : <Menu />}</button>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div key="mega" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-0 top-full hidden justify-center lg:flex">
            <div className={`card max-w-[95vw] overflow-hidden shadow-2xl dark:!bg-[#120c1f] ${active.width}`}><active.menu /></div>
          </motion.div>
        )}
      </AnimatePresence>

      {mobile && (
        <nav className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-slate-200 px-5 py-4 lg:hidden dark:border-white/10">
          {LINKS.map((l) => <Link key={l.to} to={l.to} className="block py-2.5 text-lg font-bold">{l.label}</Link>)}
          <div className="mt-4"><Label>Categories</Label></div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => <Link key={c.slug} to={`/category/${c.slug}`} className="btn btn-ghost !px-4 !py-2">{c.name}</Link>)}
          </div>
          <a href={SITE.main} className="btn btn-primary mt-5 w-full">Get the app</a>
        </nav>
      )}
    </header>
  )
}
