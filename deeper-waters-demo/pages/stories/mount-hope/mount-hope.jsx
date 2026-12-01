
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../../../styles/globals.css'

import SiteHeader from "../../../src/components/Header.jsx";
import SiteFooter from "../../../src/components/Footer.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <style>{`
      @media (max-width: 600px) {

        html, body, #root {
          width: 100%;
          max-width: 100%;
          min-width: 0;
          overflow-x: hidden;
          margin: 0;
          padding: 0;
        }

        .mount-hope-page {
          width: 100vw !important;
          max-width: 100vw !important;
          min-width: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        .mount-hope-page .hero {
          width: 100%;
          max-width: 100%;
        }

        .mount-hope-page h1 {
          font-size: 28px;
          line-height: 1.2;
          margin: 16px 8px;
        }

        .mount-hope-page iframe {
          width: 100% !important;
          max-width: 100%;
          height: 75dvh !important;
        }

        .mount-hope-page footer {
          width: 100%;
          max-width: 100%;
        }
      }
    `}</style>

    <div className="app mount-hope-page">

      <header className="hero">
        <SiteHeader />
      </header>

      <h1 style={{ textAlign: 'center' }}>
        Mount Hope Stories
      </h1>

      {/* Virtual Cemetery Tour */}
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

      {/* Project Credits */}
      <section
        style={{
          backgroundColor: 'var(--primary-light)',
          color: 'var(--primary-dark)',
          textAlign: 'center',
          padding: '35px 20px',
          borderTop: '2px solid var(--secondary-light)'
        }}
      >
        <h2 style={{
          fontSize: '28px',
          color: 'var(--primary-dark)',
          marginBottom: '25px'
        }}>
          Project Credits
        </h2>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '30px 80px'
        }}>

          <div>
            <strong>Virtual Tour & Map</strong>
            <p>Tyler Gardner</p>
          </div>

          <div>
            <strong>360° Photography</strong>
            <p>Guilherme Honorato</p>
            <p>Jonathan Ragan</p>
          </div>

        </div>
      </section>

      <SiteFooter />

    </div>
  </StrictMode>,
)
