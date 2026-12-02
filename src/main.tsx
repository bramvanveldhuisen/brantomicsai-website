import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const site = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// In de gebouwde site staat de pagina al in de HTML en neemt React die over.
// Bij `npm run dev` is #root leeg en tekent React alles zelf.
if (root.firstElementChild) hydrateRoot(root, site)
else createRoot(root).render(site)
