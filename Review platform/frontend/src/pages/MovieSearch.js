// frontend/src/pages/MovieSearch.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MovieSearch() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  const searchMovies = async () => {
    const apiKey = process.env.REACT_APP_OMDB_API_KEY;
    if (!apiKey) {
      alert('OMDb API key missing!');
      return;
    }

    try {
      // OMDb only supports title search (not full list), so we search by title
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}&type=movie`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search || []);
      } else {
        setMovies([]);
        alert(data.Error || 'No movies found');
      }
    } catch (err) {
      console.error(err);
      alert('Search failed');
    }
  };

  const handleSelect = (movie) => {
    // OMDb uses IMDb ID (e.g., "tt1375666")
    navigate(`/item/movie/${movie.imdbID}`, {
      state: { itemName: movie.Title }
    });
  };

  return (
    <div>
      <h2>Movie Reviews</h2>
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies by title..."
        />
        <button className="btn btn-primary" onClick={searchMovies}>
          Search
        </button>
      </div>

      {movies.length > 0 && (
        <div className="mt-4">
          <h5>Results:</h5>
          {movies.map(movie => (
            <div key={movie.imdbID} className="card mb-2">
              <div className="card-body d-flex align-items-center">
                {movie.Poster && movie.Poster !== 'N/A' ? (
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="me-3"
                    style={{ width: '50px', height: 'auto' }}
                  />
                ) : (
                  <div className="me-3" style={{ width: '50px', height: '75px', backgroundColor: '#eee' }}></div>
                )}
                <div>
                  <strong>{movie.Title}</strong> ({movie.Year})
                  <br />
                  <button
                    className="btn btn-sm btn-outline-primary mt-1"
                    onClick={() => handleSelect(movie)}
                  >
                    View Reviews
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}