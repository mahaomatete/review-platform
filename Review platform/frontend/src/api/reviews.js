// src/api/reviews.js
import axios from 'axios';
import { auth } from '../firebase';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
});

export const getUserId = () => {
  const userId = auth.currentUser?.uid;
  if (!userId) {
    throw new Error('User not authenticated. Please log in.');
  }
  return userId;
};

export const createReview = (reviewData) => {
  const payload = {
    userId: getUserId(),
    type: String(reviewData.type).toLowerCase(),
    itemId: String(reviewData.itemId), // ← NO .trim()
    itemName: reviewData.itemName ? String(reviewData.itemName) : null, // ← NO .trim()
    rating: Number(reviewData.rating),
    comment: String(reviewData.comment || '').trim(), // trim only comment
  };
  return API.post('/reviews', payload).then(res => res.data);
};

export const getReviews = (params = {}) => {
  const cleanParams = {};
  if (params.type) cleanParams.type = String(params.type).toLowerCase();
  if (params.itemId) cleanParams.itemId = String(params.itemId); // ← NO .trim()
  return API.get('/reviews', { params: cleanParams }).then(res => res);
};

export const updateReview = (id, reviewData) => {
  const payload = {
    userId: getUserId(),
    rating: reviewData.rating != null ? Number(reviewData.rating) : undefined,
    comment: reviewData.comment !== undefined ? String(reviewData.comment || '').trim() : undefined,
  };
  return API.put(`/reviews/${id}`, payload).then(res => res.data);
};

export const deleteReview = (id) => {
  return API.delete(`/reviews/${id}`, {
    data: {
      userId: getuserId(),
    }
  }).then(res => res.data);
};