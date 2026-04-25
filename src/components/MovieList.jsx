import MovieCard from "./MovieCard";
import "./MovieList.css";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="movie-list__empty">
        <span>🎥</span>
        <p>Aucun film trouvé.</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;