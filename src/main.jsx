import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Function_example from './components/Function_Example.jsx'

createRoot(document.getElementById('root')).render(
   <StrictMode>  
    {/* strictMode means they chek the correct syntax of our progran */}
    <App />
  </StrictMode>,
)
