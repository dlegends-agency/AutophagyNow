import { Link } from 'react-router-dom'
import { CATEGORIES, SITE } from '../data/site'
import { Logo } from './Header'

const Col = ({ title, children }) => (
  <div><p className="mb-4 text-xs font-bold tracking-widest text-slate-500 uppercase">{title}</p><ul className="space-y-2.5 text-sm">{children}</ul></div>
)
const li = (label, to, href) => (
  <li key={label}>{to ? <Link className="hover:text-violet-600" to={to}>{label}</Link> : <a className="hover:text-violet-600" href={href} target="_blank" rel="noopener">{label}</a>}</li>
)

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.02]">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{SITE.tagline}. Made by the team behind Autophagy FastTrack.</p>
        </div>
        <Col title="Categories">{CATEGORIES.map((c) => li(c.name, `/category/${c.slug}`))}</Col>
        <Col title="Explore">{[li('Blog', '/blog'), li('Free tools', '/tools'), li('Directory', '/directory'), li('Research info', '/research'), li('About', '/about'), li('Contact', null, SITE.contact), li('AI summary', null, '/llms.txt')]}</Col>
        <Col title="Follow">{[li('AutophagyTools.com', null, SITE.main), ...SITE.social.map(([n, u]) => li(n, null, u))]}</Col>
      </div>
      <p className="container-x border-t border-slate-200 py-6 text-xs text-slate-500 dark:border-white/10">
        Educational information only, not medical advice. Talk to a qualified clinician before fasting. © {new Date().getFullYear()} {SITE.name}.
      </p>
    </footer>
  )
}
