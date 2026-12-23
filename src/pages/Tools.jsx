import { useState } from 'react'
import { TOOLS } from '../data/tools'
import { PageHero, Reveal, ToolCard } from '../components/ui'

export default function Tools() {
  const [group, setGroup] = useState('All')
  const groups = ['All', ...new Set(TOOLS.map((t) => t.group))]
  const shown = TOOLS.filter((t) => group === 'All' || t.group === group)
  return (
    <>
      <PageHero eyebrow="Free tools" title="Apps, calculators and planners" text="Free to use, or free to start. More tools are on the way.">
        <div className="mt-8 flex flex-wrap gap-2">
          {groups.map((g) => <button key={g} onClick={() => setGroup(g)} aria-pressed={g === group} className={`btn !px-4 !py-2 ${g === group ? 'btn-primary' : 'btn-ghost'}`}>{g}</button>)}
        </div>
      </PageHero>
      <div className="container-x grid gap-6 pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t, i) => <Reveal key={`${group}-${t.slug}`} delay={(i % 3) * 0.08}><ToolCard tool={t} /></Reveal>)}
      </div>
    </>
  )
}
