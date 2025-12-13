import { useState } from "react";
const SearchBar = () => {
    const [isMovie,setIsMovie] = useState(null);
    const [searchEpisode,setSearchEpisode] = useState()

    const handleToggle= (state) => setIsMovie(state);

    return (
        <>
            <div className="choiceButtons">
                <div className="main-buttons">
                    <button onClick={() => handleToggle(false)}>TV</button>
                    <button onClick={() => handleToggle(true)}>Movies</button>
                </div>
                <div className="sub-buttons">
                    {isMovie 
                        ?  <input type='text' placeholder='Movie Name' />
                        :  <input type="text" placeholder="Series Name" /> 
                    }
                </div>
            </div>

            <div className="inputs">
                
            </div>
        </>
    )
}
export default SearchBar;