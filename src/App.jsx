import { useState } from "react";
import MovieList from "./components/MovieList";
import AddMovie from "./components/AddMovie";
import Filter from "./components/Filter";
import "./styles.css";

function App() {
  const [movies, setMovies] = useState([
    { title: "Inception", description: "Un voleur de rêves.", poster: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg", rating: 5 },
    { title: "Interstellar", description: "Exploration spatiale.", poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg", rating: 4 }
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  const addMovie = (movie) => setMovies([...movies, movie]);

  const filteredMovies = movies.filter(
    m => m.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
         (ratingFilter === "" || m.rating >= ratingFilter)
  );

  return (
    <div className="app">
      <h1>Ma Cinéma App</h1>
      <AddMovie addMovie={addMovie} />
      <Filter titleFilter={titleFilter} setTitleFilter={setTitleFilter} ratingFilter={ratingFilter} setRatingFilter={setRatingFilter} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;