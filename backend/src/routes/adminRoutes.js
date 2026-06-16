const express = require('express');
const router = express.Router();
const {
  getStats,
  getUserAnalytics,
  getBookingAnalytics,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

// All routes require admin access
router.use(protect, admin);

router.get('/stats', getStats);
router.get('/users-analytics', getUserAnalytics);
router.get('/booking-analytics', getBookingAnalytics);

module.exports = router;
