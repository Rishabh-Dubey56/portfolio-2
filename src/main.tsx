import { createRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/plus-jakarta-sans/wght-italic.css'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/gelasio/wght-italic.css'
import './styles.css'
import App from './App'

document.documentElement.dataset.js = ''
createRoot(document.getElementById('root')!).render(<App />)
