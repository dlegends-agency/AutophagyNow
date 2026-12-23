import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const STAGES = [
  { range: '0–12 h', name: 'Fed to fasting', at: 20, text: 'Your body uses glucose from your last meal, then draws on liver glycogen as insulin falls.' },
  { range: '12–18 h', name: 'Fat burning', at: 45, text: 'Glycogen runs lower, more fat is used for fuel and ketones begin to rise.' },
  { range: '18–24 h', name: 'Autophagy rising', at: 70, text: 'Cellular recycling is thought to increase. Exact timing in people is uncertain.' },
  { range: '24 h+', name: 'Seek advice', at: 95, text: 'Longer fasts carry real risks. Do not attempt them without medical supervision.' },
]

export default function Timeline() {
  const [i, setI] = useState(0)
  return (
    <div className="card grid items-center gap-10 p-7 sm:p-12 md:grid-cols-[auto_1fr]">
      <div className="relative mx-auto size-56">
        <svg viewBox="0 0 120 120" className="-rotate-90">
          <defs><linearGradient id="ring"><stop stopColor="#8b5cf6" /><stop offset="1" stopColor="#ec4899" /></linearGradient></defs>
          <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-slate-200 dark:stroke-white/10" />
          <motion.circle cx="60" cy="60" r="52" fill="none" stroke="url(#ring)" strokeWidth="10" strokeLinecap="round" initial={false} animate={{ pathLength: STAGES[i].at / 100 }} transition={{ duration: 0.7 }} />
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center">
          <p className="text-3xl font-extrabold">{STAGES[i].range}</p>
          <p className="text-xs text-slate-500">fasting</p>
        </div>
      </div>
      <div>
        <div className="flex flex-wrap gap-2">
          {STAGES.map((s, n) => (
            <button key={s.name} onClick={() => setI(n)} aria-pressed={n === i} className={`btn !px-4 !py-2 ${n === i ? 'btn-primary' : 'btn-ghost'}`}>{s.name}</button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-6 min-h-20 text-lg">{STAGES[i].text}</motion.p>
        </AnimatePresence>
        <p className="text-sm text-slate-500">General estimates, not measurements of your body.</p>
      </div>
    </div>
  )
}
