// Content quality report: `npm run audit`. Writes content-audit.csv.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { metaDescription, parse } from './content-plugin.js'

const rows = readdirSync('src/content', { recursive: true }).filter((f) => f.endsWith('.md')).sort().map((f) => {
  const { meta, body } = parse(readFileSync(`src/content/${f}`, 'utf8'), f)
  const words = body.replace(/\[\^[\w-]+\]/g, '').replace(/[#*-]/g, ' ').split(/\s+/).filter(Boolean).length
  const cites = (body.match(/\[\^[\w-]+\]/g) ?? []).length
  return { file: f, words, cites, title: meta.title.length, description: metaDescription(meta.description, body).length }
})
const count = (test) => rows.filter(test).length
console.log(`Articles: ${rows.length}
Under 300 words: ${count((r) => r.words < 300)}
300 to 599 words: ${count((r) => r.words >= 300 && r.words < 600)}
600 words or more: ${count((r) => r.words >= 600)}
No inline citation: ${count((r) => !r.cites)}
Title over 60 characters: ${count((r) => r.title > 60)}
Description under 110 characters: ${count((r) => r.description < 110)}`)
writeFileSync('content-audit.csv', 'file,words,citations,title_length,description_length\n' + rows.map((r) => Object.values(r).join(',')).join('\n') + '\n')
