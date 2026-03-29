import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Clock from './Clock'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Clock/>
  </StrictMode>,
)
