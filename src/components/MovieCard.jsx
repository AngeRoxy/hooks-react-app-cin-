import { useState } from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

function Stars({ note }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`star ${i <= note ? "star--filled" : ""}`}>
          ★
        </span>
      ))}
    </div>
  );
}

function MovieCard({ movie }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card" style={{ textDecoration: "none" }}>
      <div className="movie-card__poster">
        {imgError || !movie.posterURL ? (
          <div className="movie-card__poster-placeholder">🎬</div>
        ) : (
          <img
            src={movie.posterURL}
            alt={movie.titre}
            onError={() => setImgError(true)}
          />
        )}
      </div>

      <div className="movie-card__info">
        <h3 className="movie-card__title" title={movie.titre}>
          {movie.titre}
        </h3>
        <p className="movie-card__desc">{movie.description}</p>
        <div className="movie-card__rating">
          <Stars note={movie.note} />
          <span className="movie-card__rating-num">{movie.note}/5</span>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;