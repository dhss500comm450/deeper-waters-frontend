import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import {paragraphs, imagesAndCaptions} from './textData.jsx'

import '/styles/globals.css'
import './styles.css'

import SiteHeader from "../../../src/components/Header.jsx";
import SiteFooter from "../../../src/components/Footer.jsx";
import Attribution from '/src/components/StoryAttribution.jsx';


function ImageWithCaption({imageNumber, imageClassList = "", imageID = ""}) {
  const item = imagesAndCaptions[imageNumber];

  if (!item) {
    return null;
  }

  return (
    <div className="imgAndCaption">
      <img
        src={item.image}
        alt={item.alt || item.caption || ""}
        className={imageClassList}
        id={imageID}
      />
      <p className="caption">{item.caption}</p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <header className="hero">
        <SiteHeader />
        <img src="https://picsum.photos/2000/400" className="bannerImg"></img>
      </header>
      <main>
        <div id="titleBarDiv">
          <h1>The Legend of the Empeyville Frog</h1>
        </div>
        <section id="part1" className="pageSection">
          <div className="centered">
            <div className="sideBySide">
              <p>{paragraphs.p1}</p>
              <ImageWithCaption imageNumber={1} imageID = "frogImage"/>
            </div>
            <p>{paragraphs.p2}</p> <br></br>
            <div className="sideBySide">
              <ImageWithCaption imageNumber={1} imageID = "frogImage"/>
              <div>
                <p>{paragraphs.p3}</p>
                <br></br>
                <p>{paragraphs.p4}</p>
              </div>
            </div>
            <br></br>
            <p>{paragraphs.p5}</p>
          </div>
        </section>
        <section id="part2" className="pageSection">
          <div className='centered'>
            <div className="sideBySide">
              <h1>The Truth Behind The Legend</h1>
            </div>
            <p>{paragraphs.p6}</p>
            <div className="sideBySide">
              <ImageWithCaption imageNumber={1} imageID = "frogImage"/>
              <p>{paragraphs.p7}</p>
            </div>
            <p>{paragraphs.p8}</p>
            <div className="sideBySide">
              <div>
                <br></br>
                <p>{paragraphs.p9}</p>
                <br></br>
                <p>{paragraphs.p10}</p>
                <br></br>
                <p>{paragraphs.p11}</p>
              </div>
              <ImageWithCaption imageNumber={2} imageID = "frogImage"/>
            </div>

            <br></br>
            <p>{paragraphs.p12}</p>
            <br></br>

          </div>
        </section>
      </main>
      <Attribution story="bigFrog" />
      <SiteFooter />
    </div>
  </StrictMode>,
)

