import '../css/Favorites.css';
import { useMovieContext } from '../contexts/MovieContext';
import MovieCard from '../components/MovieCard';

function Favorites() {
    const { favorites } = useMovieContext();

    if(favorites) {
        return (
            <div className='favorites'>
                <h2>My Favorite Movies</h2>
                <div className='favorites-grid'>
                    {favorites.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className='favorites-empty'>
            <h2>No Favorites Movies Yet</h2>
            <p>Add Favorites Movies now, they will be appeared here.</p>
        </div>
    )

}

export default Favorites;