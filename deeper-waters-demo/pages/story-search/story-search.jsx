import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import SiteFooter from '../../src/components/Footer.jsx'
import SiteHeader from '../../src/components/Header.jsx'

import "/styles/globals.css";
import './style.css'
// import list of all styles here.
const allCatagoryTags = ["Folk Lore", "Local Famous", "Cryptids", "Music", "Historical", "Oneida", "Geneseo",  "3D", "Interactive"];

/** Checks each for the given story:
 * - if the title contains the search Term
 * - if any of the story tags match with the selected tag filters
 * @param {*} story Story Object to check
 * @param {*} searchTerm Term in Search Query
 * @param {*} tagFilters Selected tags from Filter
 * @returns True if story should be shown based on search
*/
function isFoundInSearch(story, searchTerm, tagFilters) {
  return (story.title.toLowerCase().includes(searchTerm) && isTagIncluded(story.tags, tagFilters))
}
// right now the search is inclusive like, not all tag filters have to be met: if one is met, then show
/** Checks if any of the story tags are included in the tag Filters
 * @param {*} storyTags Tags that are related to a story
 * @param {*} tagFilters Selected tags to check if they are within a story
 * @returns True if criterion met
 */
function isTagIncluded(storyTags, tagFilters) {
  // case if no tags are selected, should ignore
  if (tagFilters.length <= 0) return true;
  // loop through each selected tag filter
  for (const selectedTag of tagFilters) {
    // if storyTags includes the selected tag, return true
    if (storyTags.includes(selectedTag)) {
      return true;
    }
  }
  // alternatively return false if none found
  return false;
}

import storyList from "../../src/data/stories_info.js"

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterMenueOpen, setFilterMenuetagFilters] = useState(false)
  const [tagFilters, setTagFilter] = useState([]);
  
  const lowerCaseSearchQuery = searchQuery.toLowerCase();
  const filteredStoryList = storyList.filter((story) => isFoundInSearch(story, lowerCaseSearchQuery, tagFilters))

  return (
    <>
      <SiteHeader />
      <main className="container">
        <h1 id="title">Story Search</h1>
        {/*hides the story search when searching */}
        {(/* {true || !searchQuery.trim() && storyList.length > 0 && ( */
          <Featured story={storyList[0]} />
        )}

        <hr className="divider" />

        <div className="stories-header">
          <h2>Stories</h2>
          <Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} filterMenueOpen={filterMenueOpen} setFilterMenuetagFilters={setFilterMenuetagFilters} tagFilters={tagFilters} setTagFilter={setTagFilter}/>
        </div>

        <StoryGrid stories={filteredStoryList} />
      </main>
      <SiteFooter />
    </>
  )
}

function Search({ searchQuery, setSearchQuery, filterMenueOpen, setFilterMenuetagFilters, tagFilters, setTagFilter}) {
  return (
    <div className="search-container">
      <div className="search-main-components">
        <input
          type="text"
          placeholder="Search for a story..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          id="search-input"
        />
        <img 
          src="https://picsum.photos/seed/search/25/25" 
          alt="search icon"
          className="search-icon"
        />
        <button 
          class="search-filter-toggle"
          onClick={() => setFilterMenuetagFilters((priorState) => !priorState)}
        >
          {(filterMenueOpen && ( // if-else statement using short circuting
            <p class="search-filter-active">=</p>
          )) || (
            <p class="">=</p>
          )}
        </button>
      </div>
      {(filterMenueOpen && ( // if statement for when the menue is open
          <div className="search-filter-menue">
            {allCatagoryTags.map((tag) => (
              <TagSelectionButton tag={tag} tagFilters={tagFilters} setTagFilter={setTagFilter}/>
            ))}
          </div>
        ))
      }
    </div>
  )
}

function TagSelectionButton({ tag , tagFilters, setTagFilter}) {
  // modify class if tag selected
  let buttonClass = "search-filter-inactive";
  if (tagFilters.includes(tag)) {buttonClass = "search-filter-active"}
  return <>
    <button
      key={tag}
      className={buttonClass}
      onClick={() => {
        setTagFilter((prevFilters) =>
          prevFilters.includes(tag) 
            ? prevFilters.filter((item) => item !== tag) // Remove if already active
            : [...prevFilters, tag] // Add new copy if not active
        );
      }}
    >
      {tag}
    </button>
  </>
}
function Featured({ story }) {
  return (
    <section id="featured">
      {/* <h2 className="featured-label">Featured</h2> */}
      <a href={story.pageRef} className="featured-card">
        <img 
          src={story.featuredImage} 
          alt={story.altText} 
          className="featured-cover-image"
        />
        <div className="featured-overlay">
          <span className="featured-hook">{story.hook}</span>
          <h3 className="featured-title">{story.title}</h3>
        </div>
      </a>
    </section>
  )
}

function StoryGrid({ stories }) {
  if (stories.length === 0) {
    return <p className="no-results">No stories found matching your search.</p>
  }

  return (
    <div id="story-grid">
      {stories.map((story) => (
        StoryGridCard(story)
      ))}
    </div>
  )
}
/** Creates the HTML of a 'Card' that contain the stories's clickable image and title, catagory tags,
 * and short snapshot brief text from given 'story' Object.
 * @param {*} story A object formated with the same key-value pairs as found in stories_info.js; A story Object
 * @returns Story Card HTML
 */
function StoryGridCard(story) {
  //
  return (
    // Key is important for objects created through a loop, allows node to seperate the elements
  <article key={story.id} className="story-card">
    <a href={story.pageRef} className="story-image-link">
      <img 
        src={story.image} 
        alt={story.altText} 
        className="story-cover-image"
      />
    </a>
    <h2 className="story-title">
      <a href={story.pageRef}>{story.title}</a>
    </h2>
    <div className="story-tag-list">
      {story.tags.map((catagoryTag) => (
        <p className="story-tag">{catagoryTag}</p>
      ))}
    </div>
    <p className="story-summary">
      {story.breif}
    </p>
  </article>
  )
}

export default App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)