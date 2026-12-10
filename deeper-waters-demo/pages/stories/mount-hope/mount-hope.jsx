
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../../../styles/globals.css'

import SiteHeader from "../../../src/components/Header.jsx";
import SiteFooter from "../../../src/components/Footer.jsx";
import Attribution from '/src/components/StoryAttribution.jsx';

import pageBanner from "./img/PanoramicMountHope02.jpg";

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

      {/* Cemetery Introduction */}
      <section
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '10px 24px 30px',
          color: 'var(--primary-dark)',
          textAlign: 'center'
        }}
      >
        <h2 style={{
          color: 'var(--primary-dark)',
          marginBottom: '16px'
        }}>
          A Cemetery Unlike Any Other
        </h2>

        <p style={{
          lineHeight: '1.7',
          marginBottom: '16px'
        }}>
          Founded in 1838, Mount Hope Cemetery is recognized
          as the first municipal Victorian cemetery in the
          United States. Inspired by Mount Auburn Cemetery
          in Massachusetts, Mount Hope was designed as a
          park-like landscape where nature, history, and
          remembrance come together.
        </p>

        <p style={{
          lineHeight: '1.7',
          marginBottom: '30px'
        }}>
          With its glacially carved hills, winding pathways,
          historic monuments, and more than 350,000
          individuals laid to rest, the cemetery preserves
          generations of Rochester's history, including the
          lives of Susan B. Anthony and Frederick Douglass.
        </p>

        {/* Tour Introduction */}
        <h2 style={{
          color: 'var(--primary-dark)',
          marginBottom: '16px'
        }}>
          Explore Mount Hope
        </h2>

        <p style={{
          marginBottom: '20px',
          lineHeight: '1.7'
        }}>
          Step inside Mount Hope Cemetery through our
          interactive 360° virtual tour. Follow the winding
          pathways, discover historic monuments, and uncover
          the stories of the individuals who helped shape
          our history.
        </p>

        {/* Virtual Tour Instructions */}
        <div
          style={{
            backgroundColor: 'var(--primary-dark)',
            color: 'var(--primary-light)',
            padding: '20px 24px',
            borderRadius: '8px',
            lineHeight: '1.8',
            textAlign: 'left',
            border: '1px solid var(--secondary-light)'
          }}
        >
          <h2 style={{
            color: 'var(--primary-light)',
            marginBottom: '12px',
            textAlign: 'center'
          }}>
            How to Explore
          </h2>

          <p>
            <strong>Look around:</strong> Click and drag or
            swipe to explore your surroundings.
          </p>

          <p>
            <strong>Navigate:</strong> Select the arrows
            to move throughout the cemetery.
          </p>

          <p>
            <strong>Discover stories:</strong> Select the
            flower markers to learn about the individuals
            buried there.
          </p>

          <p>
            <strong>Story Nearby:</strong> Watch for
            notifications indicating that a story is
            waiting to be discovered.
          </p>

          <p>
            <strong>Fullscreen:</strong> Select the
            fullscreen button for a more immersive
            experience.
          </p>
        </div>
      </section>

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

      {/* Project Credits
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
      </section> */}

      <Attribution story="mtHope" />
      <SiteFooter />
    </div>
  </StrictMode>,
)
