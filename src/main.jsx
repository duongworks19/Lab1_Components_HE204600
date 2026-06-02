import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import Button from './components/Button.jsx'
import Heading from './components/Heading.jsx'
import Paragraph from './components/Paragraph.jsx'
import ToggleDarkMode from './components/ToggleDarkMode.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Heading />
    <Paragraph />
    <Button />
    <ToggleDarkMode />
  </StrictMode>,
)
