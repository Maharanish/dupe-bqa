import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { StoreProvider } from './lib/store'
import { STORE_NAME, STORE_TAGLINE } from './data/brand'
import './styles/base.css'
import './styles/header.css'
import './styles/product.css'
import './styles/checkout.css'
import './styles/pages.css'

document.title = `${STORE_NAME} — ${STORE_TAGLINE}`
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#111"/><text x="16" y="23" font-family="Georgia,serif" font-size="20" fill="#fff" text-anchor="middle">${STORE_NAME[0]}</text></svg>`
document.getElementById('favicon')?.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
