import { StrictMode } from 'react'
import SmoothScroll from './components/SmoothScroll'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <><SmoothScroll /><App /></>
  </StrictMode>,
)
