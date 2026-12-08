import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

window.addEventListener('vite:preloadError', (event) => {
  const lastReload = Number(sessionStorage.getItem('vite-preload-reload') || 0)
  if (Date.now() - lastReload > 10_000) {
    event.preventDefault()
    sessionStorage.setItem('vite-preload-reload', String(Date.now()))
    window.location.reload()
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
