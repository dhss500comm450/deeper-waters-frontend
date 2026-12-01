
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../../../styles/globals.css'

import SiteHeader from "../../../src/components/Header.jsx";
import SiteFooter from "../../../src/components/Footer.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="app">
      <header className="hero">
        <SiteHeader />
      </header>

      <h1 style={{ textAlign: 'center' }}>
        Mount Hope Stories
      </h1>

      <iframe
        src={`${import.meta.env.BASE_URL}mount-hope-tour/index.html`}
        title="Mount Hope Virtual Cemetery Tour"
        style={{
          width: '100%',
          height: '80vh',
          border: 'none',
          display: 'block'
        }}
        allowFullScreen
      />

      <SiteFooter />
    </div>
  </StrictMode>,
)
