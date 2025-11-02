// src/components/ReviewForm.js
import React, { useState } from 'react';
import { createReview } from '../api/reviews';

export default function ReviewForm({ type, itemId, itemName, onReviewCreated }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createReview({ type, itemId, itemName, rating, comment });
      if (onReviewCreated) onReviewCreated();
      setComment('');
    } catch (err) {
      alert('❌ ' + (err.message || 'Failed to submit review'));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Rating</label>
        <select className="form-select" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} ⭐</option>)}
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Comment</label>
        <textarea className="form-control" value={comment} onChange={(e) => setComment(e.target.value)} rows="3" />
      </div>
      <button type="submit" className="btn btn-primary w-100">Submit Review</button>
    </form>
  );
}