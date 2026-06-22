import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AnimeProvider } from './context/AnimeContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AnimeProvider>
      <App />
    </AnimeProvider>
  </StrictMode>,
);
