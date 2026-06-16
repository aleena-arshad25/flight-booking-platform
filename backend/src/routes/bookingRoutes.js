const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookings,
  getBooking,
  cancelBooking,
  updateBookingStatus,
  getBookingStats,
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/auth');

// All routes are protected
router.use(protect);

router.post('/', createBooking);
router.get('/', getBookings);
router.get('/stats', admin, getBookingStats);
router.get('/:id', getBooking);
router.put('/:id/cancel', cancelBooking);
router.put('/:id/status', admin, updateBookingStatus);

module.exports = router;
