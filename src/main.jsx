import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/onest'
import './styles/type.css'
import './data/generated/tokens.css'
import './styles/site.css'
import './styles/experiences.css'
import App from './app/App'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
