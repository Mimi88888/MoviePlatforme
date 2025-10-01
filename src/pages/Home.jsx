import {MovieCard} from '../components/MovieCard.jsx';
import { useEffect, useState } from "react";
import {getPopularMoviesUrl,searchMoviesUrl } from "../services/api.js";
import "../css/Home.css"

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null)

    useEffect(() => {
         async function loadPopularMovies() {
             try {
                const popularMovies = await getPopularMoviesUrl()
                setMovies(popularMovies);
            } catch (error) {
              console.error( error);
              setError("Failed to load popular movies:" + error.message);
            }
            finally {
                setLoading(false);
            }
        }
        loadPopularMovies();    
    }, []);
          
    const handleSearch= async (e) => { 
        e.preventDefault();
        if (!searchQuery.trim()) return 
        if (loading ) return 
        setLoading(true); 
        try {
          const searchResults= await searchMoviesUrl(searchQuery);
          setMovies(searchResults);
          setError(null);
          
        } catch (error) {
          setError("Failed to search movies:" + error.message);
        } finally {
          setLoading(false);
        }
        setSearchQuery("");
    };
  return (
    <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" placeholder="Search for a movie..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}    
              />
            <button type="submit" className="search-button">Search</button>

        </form>
       {error && <div className="error">{error}</div>}
      {loading ? <div className="loading">Loading...</div> : (
        <div className="movies-grid">
          {movies
            .filter(movie =>
              !searchQuery || movie.title.toLowerCase().startsWith(searchQuery.toLowerCase())
            )
            .map(movie => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
        </div>
      )}
    </div>  
  );}

export default Home