# Popalzai Clothing Production

Website for Popalzai Clothing Production — UAE-based made-to-measure uniform and
garment production.

**Live:** https://www.popalzaiproduction.com
**Instagram:** [@popalzaiproduction](https://www.instagram.com/popalzaiproduction/)

## Stack

React 19 · TypeScript · Vite 7 · React Router 6 · Tailwind (layout utilities only)

Colour, type and spacing come from CSS custom properties, not from the Tailwind
theme. `src/index.css` holds the original system; `src/site.css` holds the
December 2026 redesign (pattern paper, Archivo + JetBrains Mono, one tracing
blue), scoped under `.site`. App.tsx applies `.site` everywhere except the
content of `/sample-maker`, which keeps its original look on purpose. Tailwind is kept purely for grid/flex/responsive
utilities, with `preflight` disabled so it doesn't fight the design tokens.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # serve the built output
```

## Structure

```
public/
  logo.png          Popalzai wordmark, black on transparent
  logo-white.png    the same wordmark in white, for dark grounds
  og.jpg            1200×630 link-preview card, the default for every page
  og/               page-specific cards (landing pages and /work), set by `image` in src/data/meta.ts
  favicon.png       the "P" mark — light browser chrome
  favicon-dark.png  the "P" mark in white — dark browser chrome
  apple-touch-icon.png
src/
  data/site.ts    ← all copy, clients, services, process, FAQ, contact details
  components/     Meta (per-route SEO), Reveal (scroll-in), SectionHead
  data/garments.ts  garment flats for the sample maker
  sections/       Hero, Manifesto, About, Services, OnSite, SampleMaker,
                  Process, Work, FAQ, Inquiry, Header, Footer
  pages/          one thin wrapper per route, each supplying <Meta>
```

### Editing content

**Almost everything lives in `src/data/site.ts`.** Client list, services, process
steps, FAQ entries, navigation, and contact details are all defined once and
consumed everywhere. Change it there and it changes sitewide.

### Popalzai On-Site

A second line of business, separate from made-to-measure production: master
tailors brought into the UAE, sponsored, equipped and placed full time inside a
hotel on a monthly subscription. Popalzai supplies the tailor, the visa, the
machine and a materials allowance; the property supplies a workspace and
accommodation.

Its content lives in `src/data/site.ts` under the `onSite*` exports, and renders
from `src/sections/OnSite.tsx` — which serves both the full `/on-site` page and
the homepage teaser (`<OnSite preview />`).

**No prices are published.** The rate is quoted per engagement, so the page ends
at "request a quote". If you add figures later, put them in `site.ts`, not in
the component.

### Sample maker

`/sample-maker` lets a customer pick a garment, upload artwork, drag and scale
it, and send the specification. Garment blanks are technical flats in
`src/data/garments.ts` — vector, not photography.

Garments render through `src/components/GarmentFlat.tsx`, which shades them as
cloth rather than filled outlines: a horizontal ramp for the torso turning away
from the light, a vertical ramp for top lighting, blurred crease ridges, a
clipped inner shadow, and a cast shadow. Five colourways; black is the default.

**Licensed photographic mockups.** Stock mockups (Vecteezy, Shutterstock, Adobe
Stock and the like) are copyrighted and none ship with this repo. If you licence
a pack, drop the files in `public/mockups` and set `mockup: { src, w, h }` on the
garment — the renderer will use the image instead of the vector flat, with
`printArea` read against the image's own pixel dimensions.

**Proportions in those flats are derived from real measurements** (7 viewBox
units per centimetre against a size-M spec: the tee is 52 cm chest × 72 cm
length). `cmPerUnit` converts back, which is what makes the tool report a real
artwork width in centimetres. If you add a garment, work to that scale or the
centimetre readout will lie.

**Known limit — artwork is not delivered.** The site is static with no storage,
and Formspree accepts text only. On submit the customer's *written spec* is
emailed and the composed design sheet downloads to their machine, with the page
asking them to reply with the original file attached. Real upload delivery needs
a storage backend (S3/UploadThing/Cloudinary) or a form service with file
support — a deliberate gap, not an oversight.

> **Contact email** is the single `EMAIL` constant at the top of
> `src/data/site.ts` — currently `majid@popalzaiproduction.com`. It feeds the
> footer, every `mailto:` link, the inquiry page and the JSON-LD in
> `index.html`. The previous site displayed one address while linking to a
> different one, so enquiries could land in an inbox nobody was reading.

## Routes

| Path | Notes |
| --- | --- |
| `/` | Full homepage: hero, position, services, work, process, FAQ |
| `/about` | |
| `/services` | |
| `/on-site` | Popalzai On-Site — the tailor-placement subscription |
| `/sample-maker` | Interactive garment configurator |
| `/work` | Client index |
| `/process` | |
| `/faq` | |
| `/inquiry` | The single enquiry form |
| `/uniforms-dubai` | Dubai page for "uniforms Dubai" searches — copy in `site.ts` under `dubai*` |
| `/contact` | → redirects to `/inquiry` |
| `/studio` | → redirects to `/about` |
| anything else | 404 page |

## Imagery

**The site carries no photography.** It is typographic throughout — black and
white, monospace, hairline rules. The only images are the wordmark and the
favicons, all derived from the original `Final.png` logo artwork.

If photography is added later, note that the previous version shipped 7.6 MB of
images that nothing referenced. Resize before committing and reference the file
from a component in the same change.

### Logo and icons

Generated from the 7000×5000 `Final.png` original (kept out of the repo; it lives
in git history on the pre-redesign commits):

- `logo.png` / `logo-white.png` — the full wordmark, trimmed to its ink bounds.
  The footer uses the white file rather than a CSS `invert()` filter.
- `favicon.png` / `favicon-dark.png` — the "P" and its underline on a transparent
  ground, swapped by `prefers-color-scheme` so the mark stays visible in both
  light and dark browser chrome. Deliberately not a filled square.

## Contact form

Posts to Formspree: `https://formspree.io/f/xvzvwgla`
Submissions: https://formspree.io/forms/xvzvwgla/submissions

The form validates inline, exposes errors via `aria-invalid`/`aria-describedby`,
and carries a `_gotcha` honeypot for spam. The endpoint is the `FORM_ENDPOINT`
constant in `src/data/site.ts`.

## Search engines and AI agents

`npm run build` writes these into `dist/` — none of them live in `public/`:

| File | Written by | What it is |
| --- | --- | --- |
| `/<route>/index.html` | `scripts/prerender.mjs` | Real HTML per route: title, description, canonical, JSON-LD, markup |
| `/llms.txt` | `scripts/agent-files.mjs` | The guide to the site for AI agents ([llmstxt.org](https://llmstxt.org) v2.1) |
| `/llms-full.txt` | `scripts/agent-files.mjs` | Every page as markdown, in one file |
| `/index.md`, `/services.md`, … | `scripts/agent-files.mjs` | A clean markdown copy of each page |
| `/sitemap.xml` | `scripts/agent-files.mjs` | Every route in `routeMeta`, lastmod = date of the commit built |

All of it is built from `src/data/` and the page components, so content changed
there changes everywhere. A new route needs an entry in `routeMeta`
(`src/data/meta.ts`) **and** a header block for its `.md` copy in `vercel.json`.

Each HTML page links its markdown copy (`rel="alternate" type="text/markdown"`)
and `llms.txt` (`rel="describedby"`). In `vercel.json`, each `.md` copy carries a
canonical `Link` header pointing back at its HTML page, so Google doesn't index
the copies as duplicates. `llms.txt` and `llms-full.txt` are `noindex` for search
engines and remain readable by agents.

The JSON-LD (`src/data/schema.ts`) names all seven emirates in `areaServed`, and
the homepage carries `WebSite` data so Google shows "Popalzai" as the site name.

`trailingSlash: false` in `vercel.json` sends `/services/` to `/services` with a
308, so each page has exactly one address.

**Bing / IndexNow.** `public/d25d84c0ea5042887a472e82b98b9854.txt` is the
IndexNow key. Bing's index feeds ChatGPT search and Copilot. To tell Bing (and
Yandex, Naver, Seznam) that pages changed, open:
`https://api.indexnow.org/indexnow?url=https://www.popalzaiproduction.com/&key=d25d84c0ea5042887a472e82b98b9854`

## Deployment

Vercel, auto-deploying from `main`.

`vercel.json` supplies the SPA rewrite — **this is required**. Without it, a hard
refresh or direct link to `/about` returns 404, because the server looks for a
file at that path instead of serving `index.html` and letting the router take
over. It also sets immutable cache headers on the fingerprinted `/assets/*`
bundle and a one-day cache on the brand images.

## Accessibility notes

Worth preserving if you edit these areas:

- The FAQ accordion uses real `<button>`s with `aria-expanded`/`aria-controls`,
  and animates `grid-template-rows: 0fr → 1fr` rather than capping `max-height` —
  a fixed cap silently clips longer answers.
- `overflow-x: hidden` is deliberately **not** set on `html`/`body`; it breaks
  `position: sticky`, which the About and Process layouts rely on. Overflow is
  contained on `#root` with `overflow-x: clip` instead.
- Every animation is gated behind `prefers-reduced-motion`.
- There's a skip link, and focus moves to the confirmation after the form sends.

---

© Popalzai Clothing Production — UAE-based production
