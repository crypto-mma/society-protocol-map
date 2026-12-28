import '@fontsource-variable/libre-franklin/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { Cards } from './cards/Cards'
import './index.css'

const cards = new URLSearchParams(window.location.search).get('mode') === 'cards'

createRoot(document.getElementById('root')!).render(<StrictMode>{cards ? <Cards /> : <App />}</StrictMode>)
