import { useEffect, useState } from 'react'
import { PageHero } from '../components/ui'

const PLANS = { '12:12': 12, '14:10': 14, '16:8': 16, '18:6': 18 }

const Shell = ({ title, text, children }) => (
  <>
    <PageHero eyebrow="Free tool" title={title} text={text} />
    <div className="container-x pt-10">
      <div className="card mx-auto max-w-xl p-7 sm:p-10">{children}</div>
      <p className="mx-auto mt-5 max-w-xl text-center text-xs text-slate-500">For healthy adults. Not for use during pregnancy or breastfeeding, under 18, or with a history of eating disorders. If you have diabetes or take medication, ask a clinician first.</p>
    </div>
  </>
)

const PlanPicker = ({ value, onChange, disabled }) => (
  <div className="grid grid-cols-4 gap-2">
    {Object.keys(PLANS).map((p) => <button key={p} disabled={disabled} onClick={() => onChange(p)} aria-pressed={p === value} className={`btn !px-2 !py-2.5 disabled:opacity-50 ${p === value ? 'btn-primary' : 'btn-ghost'}`}>{p}</button>)}
  </div>
)

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('fast'))
    if (saved && PLANS[saved.plan]) return saved
  } catch { /* nothing saved */ }
  return { plan: '16:8', start: null }
}
const save = (state) => { try { localStorage.setItem('fast', JSON.stringify(state)) } catch { /* storage blocked */ } }
const clock = (ms) => new Date(ms).toISOString().slice(11, 19)

export function FastingTimer() {
  const [{ plan, start }, setState] = useState({ plan: '16:8', start: null })
  const [now, setNow] = useState(0)

  useEffect(() => setState(load()), [])
  useEffect(() => {
    if (!start) return
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [start])

  const update = (next) => { setState(next); save(next) }
  const goal = PLANS[plan] * 3600000
  const elapsed = start ? Math.max(0, now - start) : 0
  const progress = Math.min(1, elapsed / goal)
  const hours = Math.floor(elapsed / 3600000)

  return (
    <Shell title="Fasting Timer" text="Your timer is saved in this browser only.">
      <PlanPicker value={plan} disabled={!!start} onChange={(p) => update({ plan: p, start })} />
      <div className="relative mx-auto my-9 size-64">
        <svg viewBox="0 0 120 120" className="-rotate-90">
          <circle cx="60" cy="60" r="52" fill="none" strokeWidth="9" className="stroke-slate-200 dark:stroke-white/10" />
          <circle cx="60" cy="60" r="52" fill="none" strokeWidth="9" strokeLinecap="round" pathLength="1" strokeDasharray={`${progress} 1`} className={`transition-all duration-1000 ${progress >= 1 ? 'stroke-emerald-500' : 'stroke-violet-500'} ${progress === 0 ? 'opacity-0' : ''}`} />
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center">
          <p className="text-4xl font-extrabold tabular-nums">{hours >= 24 ? `${hours}h` : clock(elapsed)}</p>
          <p className="mt-1 text-sm text-slate-500">{!start ? `Goal: ${PLANS[plan]} hours` : progress >= 1 ? 'Goal reached. Time to eat.' : `${clock(goal - elapsed)} left`}</p>
        </div>
      </div>
      <button className="btn btn-primary w-full" onClick={() => update({ plan, start: start ? null : Date.now() })}>{start ? 'End fast' : 'Start fasting'}</button>
    </Shell>
  )
}

const format = (minutes) => {
  const m = ((minutes % 1440) + 1440) % 1440
  const h = Math.floor(m / 60)
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

export function EatingWindow() {
  const [plan, setPlan] = useState('16:8')
  const [first, setFirst] = useState('10:00')
  const [h, m] = first.split(':').map(Number)
  const open = (h || 0) * 60 + (m || 0)
  const close = open + (24 - PLANS[plan]) * 60
  return (
    <Shell title="Eating Window Planner" text="Choose a method and when you like your first meal.">
      <PlanPicker value={plan} onChange={setPlan} />
      <label className="mt-6 block text-sm font-bold">First meal<input type="time" value={first} onChange={(e) => setFirst(e.target.value)} className="field mt-2" /></label>
      <dl className="mt-6 grid grid-cols-2 gap-4 text-center">
        {[['Eating window opens', format(open)], ['Last meal by', format(close)]].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-violet-50 p-5 dark:bg-violet-500/10"><dt className="text-xs text-slate-500">{k}</dt><dd className="mt-1 text-2xl font-extrabold">{v}</dd></div>
        ))}
      </dl>
      <p className="mt-5 text-center text-sm">Fast from <b>{format(close)}</b> until <b>{format(open)}</b> the next day.</p>
    </Shell>
  )
}

export function BmiCalculator() {
  const [unit, setUnit] = useState('metric')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const w = Number(weight), h = Number(height)
  const bmi = w > 0 && h > 0 ? (unit === 'metric' ? w / (h / 100) ** 2 : (703 * w) / h ** 2) : null
  const valid = bmi && bmi >= 8 && bmi <= 100
  const band = valid && (bmi < 18.5 ? 'Underweight — fasting is not advised' : bmi < 25 ? 'Healthy range' : bmi < 30 ? 'Overweight' : 'Obesity range')
  return (
    <Shell title="BMI Calculator" text="A rough screening number for adults. It does not measure body composition.">
      <div className="grid grid-cols-2 gap-2">
        {['metric', 'imperial'].map((u) => <button key={u} onClick={() => { setUnit(u); setWeight(''); setHeight('') }} aria-pressed={u === unit} className={`btn capitalize ${u === unit ? 'btn-primary' : 'btn-ghost'}`}>{u}</button>)}
      </div>
      <label className="mt-6 block text-sm font-bold">Weight ({unit === 'metric' ? 'kg' : 'lb'})<input type="number" min="0" inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} className="field mt-2" /></label>
      <label className="mt-4 block text-sm font-bold">Height ({unit === 'metric' ? 'cm' : 'inches'})<input type="number" min="0" inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} className="field mt-2" /></label>
      <div aria-live="polite" className="mt-6 rounded-2xl bg-violet-50 p-6 text-center dark:bg-violet-500/10">
        {valid ? <><p className="text-5xl font-extrabold">{bmi.toFixed(1)}</p><p className="mt-2 font-semibold">{band}</p></>
          : <p className="text-sm text-slate-500">{bmi ? 'Please check your numbers and units.' : 'Enter your weight and height.'}</p>}
      </div>
    </Shell>
  )
}
