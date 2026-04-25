import { useState, useMemo } from "react";
import MovieList from "./components/MovieList";
import Filtre from "./components/Filtre";
import AddMovieModal from "./components/AddMovieModal";
import initialMovies from "./data/movies";
import "./App.css";

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [searchTitle, setSearchTitle] = useState("");
  const [filterNote, setFilterNote] = useState("");
  const [showModal, setShowModal] = useState(false);

  function handleSearchTitle(val) {
    setSearchTitle(val);
    // Si l'utilisateur tape un titre, on remet la note à zéro
    if (val !== "") setFilterNote("");
  }

  function handleFilterNote(val) {
    setFilterNote(val);
    // Si l'utilisateur choisit une note, on vide la recherche titre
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

  function handleAddMovie(newMovie) {
    setMovies((prev) => [newMovie, ...prev]);
  }

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-content">
          <div>
            <h1 className="app__title">🎬 Mes films préférés</h1>
            <p className="app__subtitle">
              {movies.length} film{movies.length > 1 ? "s" : ""} dans la collection
            </p>
          </div>
          <button className="app__btn-add" onClick={() => setShowModal(true)}>
            + Ajouter un film
          </button>
        </div>
      </header>

      <main className="app__main">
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
          onAdd={handleAddMovie}
        />
      )}
    </div>
  );
}

export default App;