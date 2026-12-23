import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { DIRECTORY } from '../data/directory'
import { SITE } from '../data/site'
import { PageHero, Reveal, Spotlight } from '../components/ui'

export function Directory() {
  const [type, setType] = useState('All')
  const [q, setQ] = useState('')
  const types = ['All', ...new Set(DIRECTORY.map((d) => d.type))]
  const shown = DIRECTORY.filter((d) => (type === 'All' || d.type === type) && `${d.name} ${d.desc}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <PageHero eyebrow="Health directory" title="Trusted places to learn more" text="Research databases, public health information, nutrition data and support organisations. External listings are not endorsements of this site.">
        <input className="field mt-8 max-w-lg" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the directory…" aria-label="Search the directory" />
        <div className="mt-4 flex flex-wrap gap-2">
          {types.map((t) => <button key={t} onClick={() => setType(t)} aria-pressed={t === type} className={`btn !px-4 !py-2 ${t === type ? 'btn-primary' : 'btn-ghost'}`}>{t}</button>)}
        </div>
      </PageHero>
      <div className="container-x grid gap-5 pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((d, i) => (
          <Reveal key={`${type}-${d.name}`} delay={(i % 3) * 0.06}>
            <Spotlight as="a" href={d.url} target="_blank" rel="noopener" className="p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-violet-100 text-lg font-extrabold text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">{d.name[0]}</span>
                <ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h2 className="mt-4 font-bold">{d.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{d.desc}</p>
              <p className="mt-4 text-xs font-bold tracking-widest text-violet-600 uppercase dark:text-violet-300">{d.type}</p>
            </Spotlight>
          </Reveal>
        ))}
        {!shown.length && <p className="text-slate-500">No resources match.</p>}
      </div>
    </>
  )
}

export const About = () => (
  <>
    <PageHero eyebrow="About" title={`Why ${SITE.name} exists`} />
    <div className="container-x max-w-3xl space-y-5 pt-10 leading-relaxed">
      <p>{SITE.name} is a directory for people curious about health, fasting and autophagy. It is run by the team behind <a className="font-bold text-violet-600" href={SITE.main}>Autophagy FastTrack</a>, so our own apps and tools are featured here.</p>
      <h2 className="text-2xl font-bold">How we write</h2>
      <p>We use plain language, say when evidence is uncertain and put safety first. Articles link to sources such as peer-reviewed studies and public health organisations so you can check them.</p>
      <p>Articles are drafted with AI assistance and have not yet been reviewed by a medical professional. Our content is educational and is not a substitute for advice from a qualified clinician.</p>
      <h2 className="text-2xl font-bold">Get in touch</h2>
      <p>Suggest a resource or report a correction through our <a className="font-bold text-violet-600" href={SITE.contact}>contact page</a>.</p>
    </div>
  </>
)

export const NotFound = () => (
  <div className="container-x py-32 text-center">
    <p className="text-gradient text-7xl font-extrabold">404</p>
    <h1 className="mt-4 text-2xl font-bold">We couldn’t find that page</h1>
    <Link to="/" className="btn btn-primary mt-8">Back home</Link>
  </div>
)
