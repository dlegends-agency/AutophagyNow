import { useEffect, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'

const PHRASES = ['when does autophagy start?', '16:8 fasting schedule', 'does coffee break a fast?', 'fasting timer', 'who should not fast']

// Search bar with a rotating gradient border and a typewriter placeholder.
export default function HeroSearch({ onSearch }) {
  const [value, setValue] = useState('')
  const [hint, setHint] = useState(PHRASES[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let phrase = 0, length = 0, step = 1, timer
    const tick = () => {
      const text = PHRASES[phrase]
      length += step
      setHint(text.slice(0, length))
      let wait = step > 0 ? 65 : 30
      if (length === text.length) { step = -1; wait = 1600 }
      else if (length === 0) { step = 1; phrase = (phrase + 1) % PHRASES.length }
      timer = setTimeout(tick, wait)
    }
    timer = setTimeout(tick, 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSearch(value) }} className="group relative mx-auto mt-9 max-w-2xl rounded-full p-[2px] shadow-2xl shadow-violet-500/20">
      <div aria-hidden className="absolute inset-0 overflow-hidden rounded-full">
        <div className="absolute top-1/2 left-1/2 aspect-square w-[110%] -translate-1/2 animate-spin bg-[conic-gradient(#8b5cf6,#ec4899,#22d3ee,#8b5cf6)] [animation-duration:5s]" />
      </div>
      <div className="relative flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-6 dark:bg-[#120c1f]">
        <Search className="shrink-0 text-violet-500 transition group-focus-within:scale-125" />
        <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={`Try “${hint}”`} aria-label="Search the directory" className="min-w-0 flex-1 bg-transparent py-3 outline-none" />
        <button className="btn btn-primary !px-4 sm:!px-6" aria-label="Search"><span className="hidden sm:inline">Search</span><ArrowRight size={16} /></button>
      </div>
    </form>
  )
}
