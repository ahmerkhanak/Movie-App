import MovieCard from "../components/MovieCard";
import { useEffect, useState } from 'react';
import '../css/Home.css'
import { getPopularMovies, searchMovies } from "../services/api/api";

function Home() {

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPopularMovies() {
            try{
                const fetchMovies = await getPopularMovies();
                setMovies(fetchMovies);
            } catch (error) {
                console.error("Error fetching popular movies:", error);
            }
            finally {
                setLoading(false);
            }
        }

        fetchPopularMovies();

    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if(!searchQuery.trim()) return;
        if(loading) return;

        setLoading(true);
        try{
            const searchForMovies = await searchMovies(searchQuery);
            setMovies(searchForMovies);
            setError(null);

        } catch (error) {
            console.error("Error searching movies:", error);
            setError("Failed to search movies. Please try again.");
        } finally {
            setLoading(false);
        }

        setSearchQuery("");
    };

    return (
        <>
            <div className="home">

                <form onSubmit={handleSearch} className="search-form">
                    <input className="search-input" type="text" placeholder="Search for movies..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                    <button type="submit" className="search-button">Search</button>
                </form>
                
                {loading ? (
                    <div className="loading">Loading...</div> 
                ) : (
                     <div className="movies-grid">
                    {movies.map((movie) => movie.title.toLowerCase().startsWith(searchQuery) &&
                        (<MovieCard movie={movie} key={movie.id} />
                        ))}
                </div>
                )}

                {error && <div className="error-message">{error}</div>}
               
            </div>
        </>
    );
}

export default Home;
