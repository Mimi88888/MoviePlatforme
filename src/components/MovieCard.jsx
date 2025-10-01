import "../css/MovieCard.css"
import { useMovieContext } from "../context/MovieContext";
export function MovieCard({ movie }) {
    const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
    const favorite = isFavorite(movie.id);

    function onFavoriteClick(e) {
        e.preventDefault();
        if (favorite) {
            removeFromFavorites(movie.id);
        } else {
            addToFavorites(movie);
        }
    }
    return (
        <div className="movie-card">
                        <div className="movie-poster">
                                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                                <button className={`favorite-btn${favorite ? " active" : ""}`} onClick={onFavoriteClick} aria-label={favorite ? "Remove from favorites" : "Add to favorites"}>
                                    ♥
                                </button>
                        </div>
            <div className="movie-info"> 
                 <h1>{movie.title}</h1>
                 <p>{movie.release_date}</p>
            </div>  
        </div>
    );
}

export default MovieCard