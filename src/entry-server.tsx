import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'

/** Tekent één pagina als HTML. Wordt alleen tijdens de build gebruikt, door prerender.mjs. */
export function render(pad: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={pad}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
