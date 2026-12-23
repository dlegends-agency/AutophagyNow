// Articles live in src/content/<category>/<slug>.md
import ARTICLES from 'virtual:articles'

export { ARTICLES }
export const byCategory = (slug) => ARTICLES.filter((x) => x.category === slug)
export const trending = ARTICLES.filter((x) => x.trending)
export const guides = ARTICLES.filter((x) => x.guide)
export const minutes = (x) => x.minutes
