/**
 * Writes a real HTML file per route into dist/.
 *
 * Why this exists: the site is a Vite SPA, so every route was served the same
 * index.html. That shell carries the homepage's <title>, the homepage's
 * description, and a canonical link pointing at "/" — and the correct values
 * were only swapped in after React ran. Google renders JavaScript eventually,
 * but a canonical saying "this page is really the homepage" is exactly the
 * signal that stops a page being indexed on its own, and Bing, link previews
 * and the AI crawlers robots.txt invites do not run JavaScript at all.
 *
 * Each generated file carries that route's real head tags and its markup. The
 * markup is the app's initial state, matching what the client renders first,
 * so main.tsx hydrates it instead of discarding it.
 *
 * Run as part of `npm run build` — see package.json. Needs `vite build` and
 * `vite build --ssr` to have run first.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrEntry = join(root, 'dist-ssr', 'entry-server.js')

if (!existsSync(ssrEntry)) {
  console.error('prerender: missing %s — run `vite build --ssr` first', ssrEntry)
  process.exit(1)
}

const { render, routeMeta, titleFor, imageFor, ORIGIN, schemaFor, mdPathFor } = await import(pathToFileURL(ssrEntry).href)

/** Sets one <meta> tag's content, matched by its name or property. Fails the
 *  build if the tag is missing from index.html, rather than shipping a page
 *  without it. */
const setTag = (html, key, value) => {
  const re = new RegExp(`<meta\\s+(name|property)="${key.replace(/[.:]/g, '\\$&')}"[^>]*>`)
  if (!re.test(html)) throw new Error(`prerender: index.html has no <meta> for ${key}`)
  return html.replace(re, (_m, kind) => `<meta ${kind}="${key}" content="${attr(value)}" />`)
}

/** Points agents at the page's markdown copy and at llms.txt, both written by
 *  scripts/agent-files.mjs (llmstxt.org v2.1 link relations). */
const agentLinks = path =>
  `  <link rel="alternate" type="text/markdown" href="${mdPathFor(path)}" />\n` +
  `  <link rel="describedby" href="/llms.txt" />\n`

/** JSON-LD blocks for a route, ready to drop into <head>. `<` is escaped so
 *  no string in the data can close the script tag early. */
const jsonLd = path =>
  schemaFor(path)
    .map(obj => `  <script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>\n`)
    .join('')

const template = readFileSync(join(dist, 'index.html'), 'utf8')

/** Escape for use inside a double-quoted HTML attribute. */
const attr = s =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

let written = 0
for (const [path, entry] of Object.entries(routeMeta)) {
  const title = titleFor(entry)
  const url = ORIGIN + (path === '/' ? '/' : path)

  let html = template

  // Replace, rather than append — the shell already carries the homepage's
  // copies of all of these, and two <title>s is worse than a stale one.
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"[^>]*>/,
    `<meta name="description" content="${attr(entry.description)}" />`,
  )
  html = html.replace(
    /<link\s+rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${attr(url)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:title"[^>]*>/,
    `<meta property="og:title" content="${attr(title)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/,
    `<meta property="og:description" content="${attr(entry.description)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:url"[^>]*>/,
    `<meta property="og:url" content="${attr(url)}" />`,
  )
  // The page's own link-preview card, and the same title, description and card
  // for X. X reads og:* when twitter:* is absent, but not every client does.
  const image = imageFor(entry)
  html = setTag(html, 'og:image', image)
  html = setTag(html, 'twitter:title', title)
  html = setTag(html, 'twitter:description', entry.description)
  html = setTag(html, 'twitter:image', image)

  let body = ''
  try {
    body = render(path)
  } catch (err) {
    // A route that will not render server-side still gets correct head tags,
    // which is the part that actually decides whether it is indexed.
    console.warn('prerender: %s rendered head only — %s', path, err.message)
  }

  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  html = html.replace('</head>', `${agentLinks(path)}${jsonLd(path)}</head>`)

  const out = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  written++
  console.log('  %s  %s', path.padEnd(15), body ? `${(body.length / 1024).toFixed(1)}kB markup` : 'head only')
}

/* ---- 404 ----
   Vercel serves this with a real 404 status for anything the filesystem does
   not match, which is why vercel.json no longer carries a catch-all rewrite to
   index.html. That rewrite answered every unknown URL with the homepage shell
   and a 200, which is the soft 404 Google complains about.

   NotFound renders the same content whatever the URL, so this one file is
   correct at every path — and its markup matches what the client renders,
   which is what lets it hydrate rather than repaint. */
{
  let html = template
  const title = `Page not found — ${'Popalzai Clothing Production'}`
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"[^>]*>/,
    '<meta name="description" content="That page does not exist." />',
  )
  html = html.replace(
    /<meta\s+property="og:title"[^>]*>/,
    `<meta property="og:title" content="${attr(title)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/,
    '<meta property="og:description" content="That page does not exist." />',
  )
  html = setTag(html, 'twitter:title', title)
  html = setTag(html, 'twitter:description', 'That page does not exist.')
  // A canonical here would claim some real URL for every mistyped one, and
  // og:url would do the same in link previews. Drop both, and say noindex.
  html = html.replace(/\s*<link\s+rel="canonical"[^>]*>/, '')
  html = html.replace(/\s*<meta\s+property="og:url"[^>]*>/, '')
  html = html.replace('</head>', '  <meta name="robots" content="noindex" />\n</head>')

  let body = ''
  try {
    body = render('/404')
  } catch (err) {
    console.warn('prerender: 404 rendered head only — %s', err.message)
  }
  // The marker tells main.tsx this shell is the 404 and its markup is safe to
  // adopt, even though the path will not be in the route table.
  html = html.replace('<div id="root"></div>', `<div id="root" data-shell="404">${body}</div>`)
  writeFileSync(join(dist, '404.html'), html)
  console.log('  %s  %s', '404.html'.padEnd(15), `${(body.length / 1024).toFixed(1)}kB markup`)
}

// The SSR bundle is a build artefact, not something to deploy.
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })

console.log('prerender: %d routes written', written)
