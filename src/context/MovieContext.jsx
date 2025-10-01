import { createContext , useState,useContext, useEffect, use} from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState([]);
    useEffect(() => {
        //get the favorite from local storage
        const storedFav = localStorage.getItem("favorites");
        if (storedFav) {
            setFavorites(JSON.parse(storedFav));
            //parse: convert the string back to array
        }
    }, []);


    useEffect(() => {
        //update the local storage anytime the favorites change
        localStorage.setItem("favorites", JSON.stringify(favorites));
        //stringify : convert the array to a string
    }, [favorites]);

    const addToFavorites = (movie) => {
        setFavorites(prev => [...prev, movie]);
    };

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId));
    };

    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId);
    };

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    };

    return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
}




