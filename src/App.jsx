import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MoviePage from "./pages/MoviePage";
import initialMovies from "./data/movies";

function App() {
  // On garde les films ici pour les partager entre les pages
  const [movies, setMovies] = useState(initialMovies);

  function handleAddMovie(newMovie) {
    setMovies((prev) => [newMovie, ...prev]);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<HomePage movies={movies} onAddMovie={handleAddMovie} />}
        />
        <Route
          path="/movie/:id"
          element={<MoviePage movies={movies} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;