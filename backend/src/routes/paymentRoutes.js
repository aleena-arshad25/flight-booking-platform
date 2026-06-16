const express = require('express');
const router = express.Router();
const {
  createStripePayment,
  createPayPalPayment,
  executePayPalPayment,
  getPaymentHistory,
  requestRefund,
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

router.post('/create-stripe-payment', createStripePayment);
router.post('/create-paypal-payment', createPayPalPayment);
router.post('/execute-paypal-payment', executePayPalPayment);
router.get('/history', getPaymentHistory);
router.post('/refund/:bookingId', requestRefund);

module.exports = router;
