// frontend/src/pages/RestaurantSearch.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RestaurantSearch() {
  const [query, setQuery] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const navigate = useNavigate();

  const searchRestaurants = async () => {
    if (!query.trim()) return;

    try {
      // Encode query (e.g., "pizza in Paris")
      const encodedQuery = encodeURIComponent(query);
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodedQuery}&limit=10`;

      // Nominatim requires a User-Agent header (to prevent abuse)
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'ReviewPlatform/1.0 (student project)'
        }
      });

      const data = await res.json();
      // Filter only restaurants, cafes, fast food, etc.
      const places = data.filter(place =>
        place.class === 'amenity' &&
        ['restaurant', 'cafe', 'fast_food', 'bar', 'pub'].includes(place.type)
      );

      setRestaurants(places);
    } catch (err) {
      console.error('Search failed:', err);
      alert('Failed to search restaurants. Check console.');
    }
  };

  const handleSelect = (place) => {
    // Use Nominatim's place_id as itemId
    navigate(`/item/restaurant/${place.place_id}`, {
      state: { itemName: place.display_name }
    });
  };

  return (
    <div>
      <h2>Restaurant Reviews</h2>
      <p>Search by name and location (e.g., "pizza in New York")</p>
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., sushi in Tokyo"
        />
        <button className="btn btn-success" onClick={searchRestaurants}>
          Search
        </button>
      </div>

      {restaurants.length > 0 && (
        <div className="mt-4">
          <h5>Results:</h5>
          {restaurants.map(place => (
            <div key={place.place_id} className="card mb-2">
              <div className="card-body">
                <strong>{place.display_name.split(',')[0]}</strong>
                <br />
                <small className="text-muted">
                  {place.display_name.split(',').slice(1).join(',')}
                </small>
                <br />
                <button
                  className="btn btn-sm btn-outline-success mt-2"
                  onClick={() => handleSelect(place)}
                >
                  View Reviews
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {restaurants.length === 0 && query && <p>No restaurants found.</p>}
    </div>
  );
}