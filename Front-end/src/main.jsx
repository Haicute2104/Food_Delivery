import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { UserProvider } from './components/contexts/userContext.jsx'
import { GlobalProvider } from './components/contexts/globalContext.jsx'
import { ClientProvider } from './components/contexts/ClientContext.jsx'

createRoot(document.getElementById('root')).render(
  <GlobalProvider>
    <UserProvider>
      <ClientProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ClientProvider>
    </UserProvider>
  </GlobalProvider>
  ,
)
