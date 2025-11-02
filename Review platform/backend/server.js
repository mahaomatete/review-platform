// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const reviewsRouter = require('./routes/reviews');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/reviews', reviewsRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Review Platform Backend is running ✅' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});