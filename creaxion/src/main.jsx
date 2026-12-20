import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter/opsz.css'
import './index.css'
import App from './App.jsx'
import { parsePath } from './routes.js'

const root = document.getElementById('root')
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
function start(privacyComponent) {
  const app = <StrictMode><App privacyComponent={privacyComponent} /></StrictMode>
  if (root.dataset.prerenderPath === currentPath && root.hasChildNodes()) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}

if (parsePath(currentPath).page === 'privacy') {
  import('./pages/PrivacyPolicy.jsx').then(({ PrivacyPolicy }) => start(PrivacyPolicy)).catch(() => {
    // Preserve the server-rendered policy if a transient asset request fails.
    if (!root.hasChildNodes()) start()
  })
} else {
  start()
}
