const API_KEY="5a0684e578a1f07ab06464420b251239";
const BASE_URL="https://api.themoviedb.org/3";

export async function getPopularMoviesUrl() {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
}


export async function searchMoviesUrl(query) {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
}
export {API_KEY, BASE_URL};