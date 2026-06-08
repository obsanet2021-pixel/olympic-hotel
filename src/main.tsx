import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.tsx'

const root = document.getElementById('root')

if (!root) {
  throw new Error(
    '[Tesfaye Hotel] Could not find #root element. Check index.html.'
  )
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)