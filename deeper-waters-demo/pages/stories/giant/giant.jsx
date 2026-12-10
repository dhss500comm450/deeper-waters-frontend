import { StrictMode, useLayoutEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import SiteHeader from '../../../src/components/Header.jsx'
import SiteFooter from '../../../src/components/Footer.jsx'
import story from './story.json'
import './styles.css'

const photos = import.meta.glob('./images/*.png', { eager: true, import: 'default' })

function PhotoEssay({ sections }) {
  const essayRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)

  useLayoutEffect(() => {
    const essay = essayRef.current
    const pin = pinRef.current
    const track = trackRef.current
    const canPin = window.matchMedia('(min-width: 761px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)')
    const textPanels = Array.from(track.querySelectorAll('.photo-essay-copy'))
    let travel = 0
    let frame = 0

    function updateScroll() {
      frame = 0
      const offset = Math.min(travel, Math.max(0, -essay.getBoundingClientRect().top))
      track.style.setProperty('--essay-offset', `${-offset}px`)
    }

    function measure() {
      essay.toggleAttribute('data-pinned', canPin.matches)
      travel = 0

      if (canPin.matches) {
        // reserves room for the extra columns before laying out the next panel
        const widths = textPanels.map((copy) => copy.scrollWidth)
        textPanels.forEach((copy, index) => {
          copy.parentElement.style.setProperty('--essay-panel-width', `${widths[index]}px`)
        })
        if (track.scrollHeight <= track.clientHeight) {
          travel = Math.max(0, track.scrollWidth - pin.clientWidth)
        }
      }

      essay.toggleAttribute('data-pinned', travel > 0)
      essay.style.setProperty('--essay-travel', `${travel}px`)
      if (frame) cancelAnimationFrame(frame)
      updateScroll()
    }

    function onScroll() {
      if (travel && !frame) frame = requestAnimationFrame(updateScroll)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    canPin.addEventListener('change', measure)
    document.fonts.addEventListener('loadingdone', measure)
    track.addEventListener('load', measure, true)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      canPin.removeEventListener('change', measure)
      document.fonts.removeEventListener('loadingdone', measure)
      track.removeEventListener('load', measure, true)
    }
  }, [sections])

  return (
    <section ref={essayRef} className="photo-essay" aria-label="Photo essay">
      <div ref={pinRef} className="photo-essay-pin">
        <div ref={trackRef} className="photo-essay-track">
          {sections.map((section, index) => (
            section.image ? (
              <div className="photo-essay-photo" key={index}>
                <figure className="story-section story-figure">
                  <img src={photos[`./images/${section.image}`]} alt={section.alt} />
                  {section.caption && <figcaption>{section.caption}</figcaption>}
                </figure>
              </div>
            ) : (
              <div className="photo-essay-panel" key={index}>
                <div className="photo-essay-copy">
                  <section className="story-section story-text">
                    {section.heading && <h2>{section.heading}</h2>}
                    <p>{section.text}</p>
                  </section>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteHeader />
    <main className="story-page">
      <article>
        <header className="story-title-row story-centered">
          <h1>{story.title}</h1>
        </header>
        <div className="story-body">
          <div className="story-content">
            <p className="story-byline">By {story.author}</p>
            <p className="story-lede">{story.summary}</p>
            <hr className="story-divider" />
          </div>
          <PhotoEssay sections={story.sections} />
        </div>
      </article>
    </main>
    <SiteFooter />
  </StrictMode>
)
