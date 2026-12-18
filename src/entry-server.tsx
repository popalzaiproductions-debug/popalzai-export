import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'

// Re-exported so the prerender script gets the route table from the same
// bundle it gets the renderer from, rather than a second one.
export { routeMeta, titleFor, imageFor, ORIGIN, SITE, mdPathFor } from './data/meta'
export { schemaFor, EMIRATES } from './data/schema'
// The content itself, for scripts/agent-files.mjs, which writes llms.txt and
// the markdown copy of each page from the same data the pages render.
export * as siteData from './data/site'
export { garments, garmentColours, fitFor, decorationMethods } from './data/garments'

/**
 * Build-time render, used only by scripts/prerender.mjs.
 *
 * Nothing here runs in the browser. Every component reaches the DOM through
 * effects, which do not fire during renderToString, so the markup this
 * produces is the app's initial state — the same state the client starts in,
 * which is what lets main.tsx hydrate it rather than throw it away.
 */
export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
