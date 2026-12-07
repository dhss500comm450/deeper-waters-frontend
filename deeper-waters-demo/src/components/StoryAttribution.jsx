import { stories_contributors } from "../data/stories_contributors.js";

function ClassList(story) {

    let contributors = stories_contributors.buzzos

    return (
        <div className="story-attribution">
        {contributors.map((contributor) => (
            Contributor()
        ))}
        </div>
    );
}

function Contributor(name, role) {

    let profile = 

    return(
        <div className="">

        </div>
    );
}

export default ClassList;