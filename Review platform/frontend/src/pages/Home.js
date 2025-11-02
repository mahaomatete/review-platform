// src/pages/Home.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [movies, setMovies] = useState([
    { id: 'tt1375666', title: 'Inception', poster: 'https://placehold.co/200x300/1e3a8a/white?text=Inception' },
    { id: 'tt0111161', title: 'The Shawshank Redemption', poster: 'https://placehold.co/200x300/4f46e5/white?text=Shawshank' },
    { id: 'tt0068646', title: 'The Godfather', poster: 'https://placehold.co/200x300/dc2626/white?text=Godfather' }
  ]);

  const [restaurants, setRestaurants] = useState([
    { id: 'ChIJN1t_tDeuEmsRUsoyG83frY4', name: 'Sydney Opera House Café', image: 'https://placehold.co/200x150/dc2626/white?text=Café' },
    { id: 'ChIJL7cQ9JlZwokRkz7mKXhWdDg', name: 'Central Park Restaurant', image: 'https://placehold.co/200x150/1e3a8a/white?text=Park' },
    { id: 'ChIJq3bP4Fv31UAR7MnVpT5sY8I', name: 'Tokyo Sushi Bar', image: 'https://placehold.co/200x150/4f46e5/white?text=Sushi' }
  ]);

  // Fetch real movie posters
  useEffect(() => {
    const fetchMoviePosters = async () => {
      const apiKey = process.env.REACT_APP_OMDB_API_KEY;
      if (!apiKey) return;

      const updatedMovies = await Promise.all(
        movies.map(async (movie) => {
          try {
            const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${movie.id}`);
            const data = await res.json();
            if (data.Response === "True" && data.Poster !== "N/A") {
              return { ...movie, poster: data.Poster };
            }
            return movie;
          } catch (err) {
            console.error('Failed to fetch poster for', movie.id);
            return movie;
          }
        })
      );
      setMovies(updatedMovies);
    };

    fetchMoviePosters();
  }, []);

  return (
    <div className="container mt-4">
      {/* Welcome Section */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Welcome to Review Platform</h1>
        <p className="lead">Share your thoughts on movies and restaurants!</p>
        <div className="mt-4">
          <Link to="/movies" className="btn btn-primary me-2">Browse Movies</Link>
          <Link to="/restaurants" className="btn btn-success">Browse Restaurants</Link>
        </div>
      </div>

      {/* Featured Movies */}
      <div className="mb-5">
        <h2 className="border-bottom pb-2 d-flex align-items-center">
          <img src="https://img.icons8.com/ios-filled/24/000000/clapperboard.png" alt="Movie" className="me-2" />
          Featured Movies
        </h2>
        <div className="row g-4">
          {movies.map(movie => (
            <div key={movie.id} className="col-md-4">
              <div className="card h-100 shadow-sm border-0 rounded-3 overflow-hidden hover-lift">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="card-img-top"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{movie.title}</h5>
                  <Link to={`/item/movie/${movie.id}`} className="btn btn-outline-primary mt-auto">
                    View Reviews
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Restaurants */}
      <div className="mb-5">
        <h2 className="border-bottom pb-2 d-flex align-items-center">
          <img src="https://img.icons8.com/ios-filled/24/000000/restaurant.png" alt="Restaurant" className="me-2" />
          Featured Restaurants
        </h2>
        <div className="row g-4">
          {restaurants.map(restaurant => (
            <div key={restaurant.id} className="col-md-4">
              <div className="card h-100 shadow-sm border-0 rounded-3 overflow-hidden hover-lift">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="card-img-top"
                  style={{ height: '150px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{restaurant.name}</h5>
                  <Link to={`/item/restaurant/${restaurant.id}`} className="btn btn-outline-success mt-auto">
                    View Reviews
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center p-4 bg-light rounded">
        <h4>Don’t see your favorite movie or restaurant?</h4>
        <p>Search for it using our search pages!</p>
        <div>
          <Link to="/movies" className="btn btn-outline-primary me-2">Search Movies</Link>
          <Link to="/restaurants" className="btn btn-outline-success">Search Restaurants</Link>
        </div>
      </div>
    </div>
  );
}