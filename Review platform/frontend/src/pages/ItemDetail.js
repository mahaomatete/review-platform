// src/pages/ItemDetail.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { auth } from '../firebase';
import { getReviews, updateReview, deleteReview } from '../api/reviews';
import ReviewForm from '../components/ReviewForm';

export default function ItemDetail() {
  const { type: paramType, id: paramId } = useParams();
  const safeType = ['movie', 'restaurant'].includes(paramType) ? paramType : 'movie';
  const safeId = paramId?.trim() || (safeType === 'movie' ? 'tt1375666' : 'ChIJN1t_tDeuEmsRUsoyG83frY4');

  const [movieData, setMovieData] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    const loadData = async () => {
      if (safeType === 'movie') {
        const apiKey = process.env.REACT_APP_OMDB_API_KEY;
        if (apiKey) {
          try {
            const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${safeId}`);
            const data = await res.json();
            if (data.Response === "True") setMovieData(data);
          } catch (err) {
            console.error('Movie fetch failed');
          }
        }
      }
      await loadReviews();
      setLoading(false);
    };
    loadData();
  }, [safeType, safeId]);

  const loadReviews = async () => {
    try {
      const res = await getReviews({ type: safeType, itemId: safeId });
      setReviews(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Failed to load reviews:', err);
      setReviews([]);
    }
  };

  const handleEditStart = (review) => {
    setEditingId(review.id);
    setEditData({ rating: review.rating, comment: review.comment || '' });
  };

  const handleEditSave = async (id) => {
    try {
      await updateReview(id, editData);
      loadReviews();
      setEditingId(null);
    } catch (err) {
      alert('Failed to update review');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await deleteReview(id);
      loadReviews();
    } catch (err) {
      alert('Failed to delete review');
    }
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const itemName = movieData?.Title || `${safeType} #${safeId}`;
  const itemImage = movieData?.Poster && movieData.Poster !== "N/A"
    ? movieData.Poster
    : `https://placehold.co/300x450/4f46e5/white?text=${encodeURIComponent(itemName)}`;

  // 🔥 Get current user ID ONCE
  const currentUserId = auth.currentUser?.uid;

  return (
    <div className="container mt-4">
      <div className="row mb-4 g-4">
        <div className="col-md-4">
          <img src={itemImage} alt={itemName} className="img-fluid rounded shadow" style={{ maxHeight: '400px', objectFit: 'cover' }} />
        </div>
        <div className="col-md-8 d-flex flex-column justify-content-center">
          <h1 className="display-5 fw-bold">{itemName}</h1>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h5 className="mb-0">Write Your Review</h5>
            </div>
            <div className="card-body">
              <ReviewForm
                type={safeType}
                itemId={safeId}
                itemName={itemName}
                onReviewCreated={loadReviews}
              />
            </div>
          </div>

          <div className="card shadow-sm border-0 mt-4">
            <div className="card-header bg-light py-3">
              <h5 className="mb-0">Reviews ({reviews.length})</h5>
            </div>
            <div className="card-body">
              {reviews.length === 0 ? (
                <p className="text-muted">No reviews yet.</p>
              ) : (
                reviews.map((review) => {
                  // 🔥 DEBUG: Log to console
                  console.log('Review:', review.userId, 'Current:', currentUserId, 'Match:', review.userId === currentUserId);

                  const isOwner = review.userId === currentUserId;
                  return (
                    <div key={review.id} className="mb-3 p-3 border rounded bg-white shadow-sm">
                      <div className="d-flex align-items-start">
                        <div className="flex-shrink-0 me-3">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                            {review.userId?.substring(0, 2).toUpperCase()}
                          </div>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between">
                            <strong>{isOwner ? 'You' : `User ${review.userId?.substring(0, 8)}`}</strong>
                            <span className="text-warning">{'★'.repeat(review.rating)}</span>
                          </div>
                          <p className="mb-1">{review.comment || <em>No comment</em>}</p>
                        </div>
                      </div>

                      {editingId === review.id ? (
                        <div className="mt-2">
                          <select
                            className="form-select form-select-sm mb-2"
                            value={editData.rating}
                            onChange={(e) => setEditData({ ...editData, rating: Number(e.target.value) })}
                          >
                            {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} ⭐</option>)}
                          </select>
                          <textarea
                            className="form-control form-control-sm mb-2"
                            value={editData.comment}
                            onChange={(e) => setEditData({ ...editData, comment: e.target.value })}
                            rows="2"
                          />
                          <button className="btn btn-sm btn-success me-2" onClick={() => handleEditSave(review.id)}>Save</button>
                          <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                        </div>
                      ) : (
                        isOwner && (
                          <div className="mt-2">
                            <button className="btn btn-sm btn-outline-warning me-2" onClick={() => handleEditStart(review)}>Edit</button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(review.id)}>Delete</button>
                          </div>
                        )
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-info text-white py-3">
              <h6 className="mb-0">{safeType === 'movie' ? '🎬 About This Movie' : '🍽️ About This Restaurant'}</h6>
            </div>
            <div className="card-body">
              <p><strong>ID:</strong> {safeId}</p>
              <p><strong>Reviews:</strong> {reviews.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}