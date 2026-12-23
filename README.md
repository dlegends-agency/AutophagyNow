# AutophagyNow

Health, fasting and autophagy directory that supports https://autophagytools.com. React, Tailwind CSS, Vite.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/, one HTML file per page
```

## Where to edit

| What | File |
| --- | --- |
| Name, domain, app and social links, categories | `src/data/site.js` |
| Articles (`trending` and `guide` flags control the menus) | `src/content/` |
| Free tools and apps | `src/data/tools.js` |
| Research Info listings | `src/data/directory.js` |

A new tool with its own page also needs a route in `src/App.jsx`.

## Before launch

- Set `url` in `src/data/site.js` to get canonical tags and `sitemap.xml`.
- Have someone qualified review the health articles.
- Host `dist/` on any static host and serve `404.html` for unknown paths.

## Adding articles

Create `src/content/<category-slug>/<article-slug>.md` with `title`, `description`, `updated` and optionally `sources`, `trending`, `guide` frontmatter. Source keys are defined in `src/data/sources.js`. Sitemap, pagination, search and menus update on build.

## Links and citations
- Internal links are added automatically from the phrase list in `src/lib/links.js`; each article also lists the pages that link to it.
- Cite a source with `[^key]` in an article, using a key from `src/data/sources.js`.
- `docs/backlink-plan.md` covers earning links from other websites.

## SEO
- Set the domain in `src/data/site.js`, or build with `SITE_URL=https://example.com npm run build`. Vercel and Netlify builds pick up their own address.
- With a domain, the build writes `dist/sitemap.xml`; submit `https://example.com/sitemap.xml` in Google Search Console.
- `dist/llms.txt` and `dist/llms-full.txt` give AI assistants a plain-text version of the site.
- The share image is `public/og.png`, rendered from `scripts/og-image.html` with headless Chrome (`--screenshot=public/og.png --window-size=1200,630`).
