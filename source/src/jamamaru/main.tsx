import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import JamamaruApp from './JamamaruApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <JamamaruApp />
  </StrictMode>,
)
