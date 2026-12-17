
import { useState } from "react";

function MovieWatchlist() {
  const [movies, setMovies] = useState([]);
  const [movie, setMovie] = useState("");
  const [filter, setFilter] = useState("All");

  const addMovie = () => {
    if (!movie.trim()) return;

    setMovies(prev => [
      ...prev,
      { id: Date.now(), title: movie, watched: false }
    ]);

    setMovie("");
  };

  const toggleWatched = id => {
    setMovies(prev =>
      prev.map(m =>
        m.id === id ? { ...m, watched: !m.watched } : m
      )
    );
  };

  const visibleMovies = movies.filter(m =>
    filter === "All" ||
    (filter === "Watched" ? m.watched : !m.watched)
  );

  return (
    <div>
      <h2>Movie Watchlist</h2>

      <input
        value={movie}
        onChange={e => setMovie(e.target.value)}
        placeholder="Enter movie name"
      />

      <button onClick={addMovie}>Add Movie</button>

      <select value={filter} onChange={e => setFilter(e.target.value)}>
        <option>All</option>
        <option>Watched</option>
        <option>Unwatched</option>
      </select>

      {visibleMovies.map(m => (
        <p key={m.id}>
          {m.title} — {m.watched ? "Watched ✅" : "Pending"}
          <button onClick={() => toggleWatched(m.id)}>
            Toggle
          </button>
          <button onClick={() =>
            setMovies(prev => prev.filter(x => x.id !== m.id))
          }>
            Delete
          </button>
        </p>
      ))}
    </div>
  );
}

export default MovieWatchlist;
