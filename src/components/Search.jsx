import { useEffect } from "react";

const Search = ({}) => {
    // for use in searching the API 
    const [seriesName,setSeriesName] = useState(null)
    const [seriesId,setSeriesId] = useState()
    const [seasonNumber,setSeasonNumber] = useState()
    const [episodeNumber,setEpisodeNumber] = useState()
    const [movieName,setMovieName] = useState()
    const [movieId,setMovieId] = useState()
    // API data storage
    const [episodeDetails,setEpisodeDetails] = useState()
    const [episodeStills,setEpisodeStills] = useState()
    const [seasonDetails,setSeasonDetails] = useState()
    const [seasonStills,setSeasonStills] = useState()
    const [seriesDetails,setSeriesDetails] = useState()
    const [seriesStills,setSeriesStills] = useState()
    const [seriesTags,setSeriesTags] = useState()
    const [seriesReviews,setSeriesReviews] = useState() // maybe exchange for a simpler rating experience instead
    const [seriesPlatforms,setSeriesPlatforms] = useState()
    const [movieDetails,setMovieDetails] = useState()
    const [movieStills,setMovieStills] = useState()
    const [movieReviews,setMovieReviews] = useState()
    const [movieTags,setMovieTags] = useState()
    const [similarMovies,setSimilarMovies] = useState()
    // toggles

    const [showReviews,setShowReviews] = useState(false)
    

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwNDMwMDM3ZjZjM2U1N2JhYmQ1Y2IxMWZkZTdhNjk3OCIsIm5iZiI6MTc2NDk0ODc0Ni4yMiwic3ViIjoiNjkzMmZiMGFhNmNlOTcwNjY1NDc2NWQ0Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.9POszS5sfNIHDojIj-2N6maeV9hu5tjhhN2pZUY21I0'
        }
    };
    const links = {
        tvSearch:`https://api.themoviedb.org/3/search/tv?query=${seriesName}&include_adult=true&language=en-US&page=1`,
        tvEpisodeDetails:`https://api.themoviedb.org/3/tv/${seriesId}/season/${seasonNumber}/episode/${episodeNumber}`,
        tvEpisodeStills:`https://api.themoviedb.org/3/tv/${seriesId}/season/${seasonNumber}/episode/${episodeNumber}/images`,
        tvSeasonDetails:`https://api.themoviedb.org/3/tv/${seriesId}/season/${seasonNumber}`,
        tvSeasonStills:`https://api.themoviedb.org/3/tv/${seriesId}/season/${seasonNumber}/images`,
        tvSeriesDetails:`https://api.themoviedb.org/3/tv/${seriesId}`,
        tvSeriesStills:`https://api.themoviedb.org/3/tv/${seriesId}/images`,
        tvSeriesTags:`https://api.themoviedb.org/3/tv/${seriesId}/keywords`,
        tvSeriesReviews:`https://api.themoviedb.org/3/tv/${seriesId}/reviews`,
        tvStreamingPlatforms:`https://api.themoviedb.org/3/tv/${seriesId}/watch/providers`,
        movieSearch:`https://api.themoviedb.org/3/search/movie?${movieName}&include_adult=false&language=en-US&page=1`,
        movieDetails: `https://api.themoviedb.org/3/tv/${seriesId}/watch/providers`,
        movieStills: `https://api.themoviedb.org/3/movie/${movieId}/images`,
        movieTags: `https://api.themoviedb.org/3/movie/${movieId}/keywords`,
        movieReviews: `https://api.themoviedb.org/3/movie/${movieId}/release_dates`,
        movieSimilar: `https://api.themoviedb.org/3/movie/${movieId}/similar`

    }
    useEffect(() => {
        const fetchData = async () => {
            try {
                await fetch(links, options)
                    .then(res => res.json())
                    .then(res => {
                        // store data to state depending on link chosen
                    })
            } catch(err) {
                alert(`Something went wrong. ${err}`)
            }
        }
        fetchData();
    }, [])
    
    return (
        <>
        
        </>
    )
}
export default Search;