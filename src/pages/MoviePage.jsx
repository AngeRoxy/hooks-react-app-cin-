import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MoviePage.css";

function Stars({ note }) {
  return (
    <div className="detail__stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`detail__star ${i <= note ? "detail__star--filled" : ""}`}>
          ★
        </span>
      ))}
      <span className="detail__note">{note}/5</span>
    </div>
  );
}

function MoviePage({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  const movie = movies.find((m) => m.id === parseInt(id, 10));

  // film introuvable (URL tapée à la main par ex.)
  if (!movie) {
    return (
      <div className="detail detail--notfound">
        <p>Film introuvable.</p>
        <button className="detail__back-btn" onClick={() => navigate("/")}>
          ← Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="detail">
      <div className="detail__container">

        {/* Bouton retour */}
        <button className="detail__back-btn" onClick={() => navigate(-1)}>
          ← Retour
        </button>

        <div className="detail__layout">

          {/* Colonne gauche : poster */}
          <div className="detail__poster-wrap">
            {imgError || !movie.posterURL ? (
              <div className="detail__poster-placeholder">🎬</div>
            ) : (
              <img
                className="detail__poster"
                src={movie.posterURL}
                alt={movie.titre}
                onError={() => setImgError(true)}
              />
            )}
          </div>

          {/* Colonne droite : infos */}
          <div className="detail__info">
            <h1 className="detail__title">{movie.titre}</h1>
            <Stars note={movie.note} />

            <p className="detail__desc">
              {movie.descriptionLongue || movie.description}
            </p>

            {/* Bande-annonce */}
            {movie.trailerURL ? (
              <div className="detail__trailer-wrap">
                <h2 className="detail__trailer-title">🎞 Bande-annonce</h2>
                <div className="detail__iframe-container">
                  <iframe
                    src={movie.trailerURL}
                    title={`Bande-annonce - ${movie.titre}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <p className="detail__no-trailer">Aucune bande-annonce disponible.</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default MoviePage;