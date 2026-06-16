const express = require('express');
const router = express.Router();
const {
  getFlights,
  getFlight,
  createFlight,
  updateFlight,
  deleteFlight,
  searchFlights,
} = require('../controllers/flightController');
const { protect, admin } = require('../middleware/auth');

// Public routes
router.get('/', getFlights);
router.get('/search', searchFlights);
router.get('/:id', getFlight);

// Admin only routes
router.post('/', protect, admin, createFlight);
router.put('/:id', protect, admin, updateFlight);
router.delete('/:id', protect, admin, deleteFlight);

module.exports = router;