// src/components/ReviewList.js
import React, { useState } from 'react';
import { updateReview, deleteReview } from '../api/reviews';

export default function ReviewList({ reviews, onReviewUpdated }) {
  const currentUserId = localStorage.getItem('reviewUserId') || 'anonymous';

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ rating: 5, comment: '' });

  const handleEditStart = (review) => {
    setEditingId(review.id);
    setEditData({ rating: review.rating, comment: review.comment || '' });
  };

  const handleEditCancel = () => {
    setEditingId(null);
  };

  const handleEditSave = async (reviewId) => {
    try {
      await updateReview(reviewId, editData);
      if (onReviewUpdated) onReviewUpdated();
      setEditingId(null);
    } catch (err) {
      alert('Failed to update review');
      console.error(err);
    }
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await deleteReview(reviewId);
      if (onReviewUpdated) onReviewUpdated();
    } catch (err) {
      alert('Failed to delete review');
      console.error(err);
    }
  };

  return (
    <div className="card shadow-sm border-0 mt-4">
      <div className="card-header bg-light py-3">
        <h5 className="mb-0">Reviews ({reviews.length})</h5>
      </div>
      <div className="card-body">
        {reviews.length === 0 ? (
          <p className="text-muted fst-italic">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="mb-3 p-3 border rounded bg-white shadow-sm">
              {editingId === review.id ? (
                <div>
                  <div className="mb-2">
                    <label className="form-label">Rating</label>
                    <select
                      className="form-select form-select-sm"
                      value={editData.rating}
                      onChange={(e) => setEditData({ ...editData, rating: Number(e.target.value) })}
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>{num} ⭐</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Comment</label>
                    <textarea
                      className="form-control form-control-sm"
                      value={editData.comment}
                      onChange={(e) => setEditData({ ...editData, comment: e.target.value })}
                      rows="2"
                    />
                  </div>
                  <div>
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => handleEditSave(review.id)}
                    >
                      Save
                    </button>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={handleEditCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="d-flex align-items-start">
                    <div
                      className="flex-shrink-0 me-3 d-flex align-items-center justify-content-center rounded-circle bg-primary text-white"
                      style={{ width: '50px', height: '50px', fontSize: '1.2rem', fontWeight: 'bold' }}
                    >
                      {review.userId?.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between">
                        <h6 className="mb-1 fw-bold">{review.userId}</h6>
                        <div className="text-warning">
                          {'★'.repeat(review.rating)}
                          {'☆'.repeat(5 - review.rating)}
                        </div>
                      </div>
                      <p className="mb-1">{review.comment || <em>No comment</em>}</p>
                      <small className="text-muted">
                        {new Date(review.createdAt).toLocaleString()}
                      </small>
                    </div>
                  </div>

                  {review.userId === currentUserId && (
                    <div className="mt-2">
                      <button
                        className="btn btn-sm btn-outline-warning me-2"
                        onClick={() => handleEditStart(review)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(review.id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}