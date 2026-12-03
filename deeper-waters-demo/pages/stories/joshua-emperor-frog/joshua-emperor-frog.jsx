import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '/styles/globals.css'
import './styles.css'

import SiteHeader from "../../../src/components/Header.jsx";
import SiteFooter from "../../../src/components/Footer.jsx";
import ImageCarousel from '/src/components/Carousel.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <header className="hero">
        <SiteHeader />
        <img src="https://picsum.photos/2000/400" className="bannerImg"></img>
      </header>
      <main className="centered">
        <div id="titleBarDiv">
          <h1>The Empeyville Frog</h1>
        </div>

        <section id="part1">
          <div>
            <img src="https://picsum.photos/1000/100"></img>
          </div>
          <hr></hr>
          <div className="sideBySide">
            <p> One lazy summer’s day, long before our time, a young lad by the name of ‘Red’ McCarthy was meandering alongside the Erie Canal. A large tadpole swimming in the water caught Red’s attention and curious, he scooped up the creature. Cradled in his small hands, Red gave his new friend the name Joshua. Every day Red would watch over Joshua in his makeshift aquarium and feed him all the plants and bugs he could find. Within a week he grew a strong pair of hind legs; within a few days he grew two more front legs, and over one night he lost his tail. Under Red’s care, he had grown into a healthy bullfrog. Joshua appreciated Red, but he knew he was not meant to be a housepet. One night without any goodbyes, Joshua disappeared to live in the wetlands where he belonged. </p>
            <img src="https://picsum.photos/400/300"></img>
          </div>
          <hr></hr>
          <div className="sideBySide">
            <img src="https://picsum.photos/500/200"></img>
            <p>Eventually, Joshua was discovered by a local sawman and was offered a job. Every day, he would transport heavy lumber upon his back and on occasion would down entire trees with a single mighty kick. As he worked, Joshua became familiar with the residents of Empeyville and his frightening reputation dissolved. Joshua used his incredible abilities to serve his community. When trains and steamboats found themselves stuck, he would come to the rescue, towing them to their destination.</p>
          </div>
        </section>
        <section id="part2">

        </section>

      </main>
      <SiteFooter />
    </div>
  </StrictMode>,
)

