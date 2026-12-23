import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'motion/react'
import Header from './components/Header'
import Footer from './components/Footer'
import SearchPalette from './components/SearchPalette'
import { ROUTES } from './lib/routes'
import Home from './pages/Home'
import { Blog, Category } from './pages/Blog'
import Article from './pages/Article'
import Tools from './pages/Tools'
import { BmiCalculator, EatingWindow, FastingTimer } from './pages/ToolPages'
import { About, NotFound, Research } from './pages/Other'
import Directory from './pages/Directory'

export default function App() {
  const { pathname } = useLocation()
  const [search, setSearch] = useState({ open: false, query: '' })
  const openSearch = (query = '') => setSearch({ open: true, query })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const route = ROUTES.find((r) => r.path === pathname.replace(/(.)\/$/, '$1'))
    document.title = route?.title ?? 'Page not found | AutophagyNow'
    if (route) document.querySelector('meta[name="description"]')?.setAttribute('content', route.description)
  }, [pathname])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch((s) => ({ open: !s.open, query: '' }))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Header onSearch={openSearch} />
      {/* Opacity-only, and no initial state on the server, so prerendered pages are visible without JS. */}
      <motion.main key={pathname} initial={typeof window === 'undefined' ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home onSearch={openSearch} />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/page/:page" element={<Blog />} />
          <Route path="/category/:slug/page/:page" element={<Category />} />
          <Route path="/blog/:slug" element={<Article />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tools/fasting-timer" element={<FastingTimer />} />
          <Route path="/tools/eating-window" element={<EatingWindow />} />
          <Route path="/tools/bmi-calculator" element={<BmiCalculator />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/research" element={<Research />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
      <Footer />
      <SearchPalette {...search} onClose={() => setSearch({ open: false, query: '' })} />
    </MotionConfig>
  )
}
