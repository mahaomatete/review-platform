// backend/routes/reviews.js
const express = require('express');
const { db } = require('../firebase');

const router = express.Router();

// Helper: Validate rating (1 to 5)
const isValidRating = (rating) => {
  return typeof rating === 'number' && rating >= 1 && rating <= 5;
};

// POST /api/reviews — Create review
router.post('/', async (req, res) => {
  try {
    const { userId, type, itemId, itemName, rating, comment } = req.body;

    if (!userId || !type || !itemId || rating == null) {
      return res.status(400).json({ error: 'Missing fields: userId, type, itemId, rating' });
    }
    if (!isValidRating(rating)) {
      return res.status(400).json({ error: 'Rating must be a number between 1 and 5' });
    }

    // ✅ Use userId as-is (Firebase UID is already a clean string)
    const newReview = {
      userId: userId, // ← no String().trim() — trust the frontend
      type: String(type).toLowerCase(),
      itemId: String(itemId), // ← trim only if needed, but OMDb/Places IDs shouldn't have spaces
      itemName: itemName ? String(itemName) : null,
      rating,
      comment: comment || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const docRef = await db.collection('reviews').add(newReview);
    const savedReview = { id: docRef.id, ...newReview };

    res.status(201).json(savedReview);
  } catch (error) {
    console.error('POST /reviews error:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
});

// GET /api/reviews — Fetch all reviews for an item (public)
router.get('/', async (req, res) => {
  try {
    const { type, itemId } = req.query;
    let query = db.collection('reviews');

    if (type) query = query.where('type', '==', String(type).toLowerCase());
    if (itemId) query = query.where('itemId', '==', String(itemId)); // ← removed .trim()

    const snapshot = await query.orderBy('createdAt', 'desc').get();
    const reviews = [];

    snapshot.forEach(doc => {
      const data = doc.data();
      // Safety: skip docs missing critical fields
      if (!data.userId || !data.type || !data.itemId) {
        console.warn(`⚠️ Skipping invalid review: ${doc.id}`);
        return;
      }
      reviews.push({ id: doc.id, ...data });
    });

    res.json(reviews);
  } catch (error) {
    console.error('GET /reviews error:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// PUT /api/reviews/:id — Update review (owner-only)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, rating, comment } = req.body;

    if (!userId) return res.status(400).json({ error: 'userId required' });
    if (rating != null && !isValidRating(rating)) {
      return res.status(400).json({ error: 'Invalid rating' });
    }

    const docRef = db.collection('reviews').doc(id);
    const doc = await docRef.get();

    if (!doc.exists) return res.status(404).json({ error: 'Review not found' });

    const review = doc.data();
    // ✅ Compare userId directly (no trim)
    if (review.userId !== userId) {
      return res.status(403).json({ error: 'Not authorized to update this review' });
    }

    const updateData = { updatedAt: new Date().toISOString() };
    if (rating != null) updateData.rating = rating;
    if (comment !== undefined) updateData.comment = String(comment || '');

    await docRef.update(updateData);
    res.json({ id, ...review, ...updateData });
  } catch (error) {
    console.error('PUT /reviews/:id error:', error);
    res.status(500).json({ error: 'Failed to update review' });
  }
});

// DELETE /api/reviews/:id — Delete review (owner-only)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) return res.status(400).json({ error: 'userId required' });

    const docRef = db.collection('reviews').doc(id);
    const doc = await docRef.get();

    if (!doc.exists) return res.status(404).json({ error: 'Review not found' });

    const review = doc.data();
    // ✅ Compare userId directly
    if (review.userId !== userId) {
      return res.status(403).json({ error: 'Not authorized to delete this review' });
    }

    await docRef.delete();
    res.json({ message: 'Review deleted successfully', id });
  } catch (error) {
    console.error('DELETE /reviews/:id error:', error);
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

module.exports = router;