import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ARTICLES } from './data/articles'
import { loadBody } from './lib/body'
import './index.css'

// Load the current article first so React doesn't blank out the prerendered text.
const slug = window.location.pathname.match(/^\/blog\/([^/]+)/)?.[1]
const article = ARTICLES.find((a) => a.slug === slug)
if (article) await loadBody(article).catch(() => {})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter><App /></BrowserRouter>
  </StrictMode>,
)
