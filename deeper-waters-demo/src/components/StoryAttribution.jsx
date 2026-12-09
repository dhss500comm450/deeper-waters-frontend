import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { stories_contributors, contributor_info } from "../data/stories_contributors.js";

import "../../styles/globals.css"
import "../../styles/StoryAttribution.css"

function Attribution({story}) {

    let contributors = stories_contributors[story]

    return (
        <div className="story-attribution">
            {contributors.map((contributor) => (
                <div key={contributor.name}> 
                    <Contributor 
                        name={contributor.name} 
                        role={contributor.role} 
                    />
                </div>
            ))}
        </div>
    );
}

function Contributor({name, role}) {

    console.log(name);
    let profile = contributor_info[name];
    console.log(profile);

    return(
        <div className="vertical">
            <p className="contributorName">{name}</p>
            <p className="contributorRole">{role}</p>
            <img src={profile.headshot} className="headshot"></img>
            {profile.links.map((link) => (
                <div key={link}>
                    <a href={link}>{link}</a>
                </div>
            ))}
        </div>
    );
}

export default Attribution;