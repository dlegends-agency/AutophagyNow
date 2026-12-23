import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { CornerDownLeft, Search } from 'lucide-react'
import { ARTICLES, trending } from '../data/articles'
import { TOOLS } from '../data/tools'
import { DIRECTORY } from '../data/directory'

const INDEX = [
  ...ARTICLES.map((a) => ({ type: 'Article', title: a.title, text: `${a.excerpt} ${a.category}`, to: `/blog/${a.slug}` })),
  ...TOOLS.filter((t) => t.to || t.href).map((t) => ({ type: 'Tool', title: t.name, text: `${t.desc} ${t.group}`, to: t.to, href: t.href })),
  ...DIRECTORY.map((d) => ({ type: 'Resource', title: d.name, text: `${d.desc} ${d.type}`, href: d.url })),
]

export function search(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return trending.slice(0, 5).map((a) => ({ type: 'Trending', title: a.title, to: `/blog/${a.slug}` }))
  return INDEX.map((item) => {
    const title = item.title.toLowerCase()
    const all = `${title} ${item.text.toLowerCase()}`
    if (!words.every((w) => all.includes(w))) return null
    return { ...item, score: words.filter((w) => title.includes(w)).length }
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 7)
}

export default function SearchPalette({ open, query, onClose }) {
  return <AnimatePresence>{open && <Palette initial={query} onClose={onClose} />}</AnimatePresence>
}

function Palette({ initial, onClose }) {
  const [q, setQ] = useState(initial)
  const [index, setIndex] = useState(0)
  const results = useMemo(() => search(q), [q])
  const navigate = useNavigate()
  const input = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    input.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = ''; previous?.focus?.() }
  }, [])

  const go = (r) => {
    if (!r) return
    onClose()
    if (r.to) navigate(r.to)
    else window.open(r.href, '_blank', 'noopener')
  }
  const onKey = (e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)) }
    if (e.key === 'Enter') { e.preventDefault(); go(results[index]) }
  }

  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-slate-950/60 p-4 pt-[10vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div initial={{ scale: 0.95, y: -16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97 }} onKeyDown={onKey}
        className="card mx-auto max-w-2xl overflow-hidden shadow-2xl dark:!bg-[#120c1f]">
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 dark:border-white/10">
          <Search className="text-violet-500" />
          <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setIndex(0) }} placeholder="Search articles, tools and resources…" aria-label="Search" className="w-full bg-transparent py-5 text-lg outline-none" />
          <button onClick={onClose} className="rounded-md border border-slate-300 px-2 py-1 text-xs dark:border-white/20">Esc</button>
        </div>
        <ul className="max-h-[55vh] overflow-y-auto p-2">
          {results.map((r, i) => (
            <motion.li key={r.title} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.035 }}>
              <button onClick={() => go(r)} onMouseEnter={() => setIndex(i)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left ${i === index ? 'bg-violet-100 dark:bg-violet-500/20' : ''}`}>
                <span className="w-18 shrink-0 text-[10px] font-bold tracking-widest text-violet-600 uppercase dark:text-violet-300">{r.type}</span>
                <span className="flex-1 text-sm font-semibold">{r.title}</span>
                {i === index && <CornerDownLeft size={15} />}
              </button>
            </motion.li>
          ))}
          {!results.length && <li className="p-8 text-center text-sm text-slate-500">Nothing found for “{q}”.</li>}
        </ul>
      </motion.div>
    </motion.div>
  )
}
