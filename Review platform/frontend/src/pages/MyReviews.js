// src/pages/MyReviews.js
import React, { useEffect, useState } from 'react';
import { auth } from '../firebase';
import { getReviews } from '../api/reviews';

export default function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentUserId = auth.currentUser?.uid;

  const loadMyReviews = async () => {
    if (!currentUserId) {
      setReviews([]);
      setLoading(false);
      return;
    }

    try {
      const res = await getReviews();
      const myReviews = res.data.filter(review => review.userId === currentUserId);
      setReviews(myReviews);
    } catch (err) {
      console.error('Failed to load your reviews:', err);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyReviews();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Loading your reviews...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>My Reviews ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <div className="text-center p-5 bg-light rounded">
          <img
            src="https://img.icons8.com/ios-filled/100/000000/empty-box.png"
            alt="No reviews"
            className="mb-3"
          />
          <p className="lead">You haven’t written any reviews yet.</p>
          <Link to="/movies" className="btn btn-primary mt-2">Browse Movies</Link>
          <Link to="/restaurants" className="btn btn-success mt-2 ms-2">Browse Restaurants</Link>
        </div>
      ) : (
        reviews.map((r) => (
          <div key={r.id} className="card mb-3 shadow-sm">
            <div className="card-body d-flex align-items-start">
              <div className="me-3" style={{ width: '60px', height: '60px', backgroundColor: '#eee', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="fw-bold" style={{ fontSize: '1.5rem' }}>
                  {r.userId?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-grow-1">
                <h5 className="card-title">{r.itemName || `${r.type} ${r.itemId}`}</h5>
                <p><strong>{r.rating}/5</strong> — {r.comment || <em>No comment</em>}</p>
                <small className="text-muted">{new Date(r.createdAt).toLocaleString()}</small>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}