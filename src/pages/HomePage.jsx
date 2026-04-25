import { useState, useMemo } from "react";
import MovieList from "../components/MovieList";
import Filtre from "../components/Filtre";
import AddMovieModal from "../components/AddMovieModal";
import "./HomePage.css";

function HomePage({ movies, onAddMovie }) {
  const [searchTitle, setSearchTitle] = useState("");
  const [filterNote, setFilterNote] = useState("");
  const [showModal, setShowModal] = useState(false);

  function handleSearchTitle(val) {
    setSearchTitle(val);
    if (val !== "") setFilterNote("");
  }

  function handleFilterNote(val) {
    setFilterNote(val);
    if (val !== "") setSearchTitle("");
  }

  function handleReset() {
    setSearchTitle("");
    setFilterNote("");
  }

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchTitle = movie.titre
        .toLowerCase()
        .includes(searchTitle.toLowerCase());
      const matchNote =
        filterNote === "" || movie.note >= parseInt(filterNote, 10);
      return matchTitle && matchNote;
    });
  }, [movies, searchTitle, filterNote]);

  return (
    <div className="home">
      <header className="home__header">
        <div className="home__header-content">
          <div>
            <h1 className="home__title">🎬 Mes films préférés</h1>
            <p className="home__subtitle">
              {movies.length} film{movies.length > 1 ? "s" : ""} dans la collection
            </p>
          </div>
          <button className="home__btn-add" onClick={() => setShowModal(true)}>
            + Ajouter un film
          </button>
        </div>
      </header>

      <main className="home__main">
        <Filtre
          searchTitle={searchTitle}
          onSearchTitle={handleSearchTitle}
          filterNote={filterNote}
          onFilterNote={handleFilterNote}
          onReset={handleReset}
          count={filteredMovies.length}
          total={movies.length}
        />

        <MovieList movies={filteredMovies} />
      </main>

      {showModal && (
        <AddMovieModal
          onClose={() => setShowModal(false)}
          onAdd={onAddMovie}
        />
      )}
    </div>
  );
}

export default HomePage;