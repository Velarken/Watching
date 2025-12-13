import { useState } from "react";
const SearchBar = () => {
    const [isMovie,setIsMovie] = useState(false);

    const handleToggle= () => setIsMovie(!isMovie);

    return (
        <>
            <div className="choiceButtons" onClick={handleToggle}>
                <button>TV</button>
                <button>Movies</button>
            </div>

            <form>
                {!isMovie 
                ? (
                    <form>
                        <p>Its TV!</p>
                    </form>
                ) : (
                    <form>
                        <p>Its a Movie!</p>
                    </form>
                ) }
            </form>
        </>
    )
}
export default SearchBar;