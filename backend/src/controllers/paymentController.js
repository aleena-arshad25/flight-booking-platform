const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const paypal = require('paypal-rest-sdk');
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');

// Configure PayPal
paypal.configure({
  mode: process.env.PAYPAL_MODE || 'sandbox',
  client_id: process.env.PAYPAL_CLIENT_ID,
  client_secret: process.env.PAYPAL_CLIENT_SECRET,
});

// @desc    Create Stripe payment intent
// @route   POST /api/payments/create-stripe-payment
// @access  Private
const createStripePayment = async (req, res) => {
  try {
    const { bookingId, paymentMethodId } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking belongs to user
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.finalPrice.amount * 100), // Convert to cents
      currency: booking.finalPrice.currency.toLowerCase(),
      payment_method: paymentMethodId,
      confirm: true,
      metadata: {
        bookingId: booking._id.toString(),
        userId: req.user._id.toString(),
        bookingReference: booking.bookingReference,
      },
    });

    // Update booking payment status
    if (paymentIntent.status === 'succeeded') {
      booking.payment.status = 'completed';
      booking.payment.transactionId = paymentIntent.id;
      booking.payment.paymentDate = new Date();
      booking.status = 'confirmed';
      await booking.save();
    }

    res.status(200).json({
      success: true,
      data: {
        paymentIntent,
        booking: booking,
      },
    });
  } catch (error) {
    console.error('Stripe payment error:', error);
    res.status(500).json({ message: 'Payment failed', error: error.message });
  }
};

// @desc    Create PayPal payment
// @route   POST /api/payments/create-paypal-payment
// @access  Private
const createPayPalPayment = async (req, res) => {
  try {
    const { bookingId, returnUrl, cancelUrl } = req.body;

    const booking = await Booking.findById(bookingId).populate(
      'flight',
      'flightNumber departureAirport arrivalAirport'
    );
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking belongs to user
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const payment = {
      intent: 'sale',
      payer: {
        payment_method: 'paypal',
      },
      redirect_urls: {
        return_url: returnUrl || `${process.env.FRONTEND_URL}/payment-success`,
        cancel_url: cancelUrl || `${process.env.FRONTEND_URL}/payment-cancel`,
      },
      transactions: [
        {
          amount: {
            total: booking.finalPrice.amount.toFixed(2),
            currency: booking.finalPrice.currency,
          },
          description: `Flight Booking: ${booking.bookingReference}`,
          custom: booking._id.toString(),
          item_list: {
            items: [
              {
                name: `Flight ${booking.flight?.flightNumber || 'Booking'}`,
                description: `${booking.flight?.departureAirport || 'N/A'} to ${booking.flight?.arrivalAirport || 'N/A'}`,
                quantity: booking.numberOfPassengers,
                price: (booking.finalPrice.amount / booking.numberOfPassengers).toFixed(2),
                currency: booking.finalPrice.currency,
              },
            ],
          },
        },
      ],
    };

    const createPayment = (paymentData) => {
      return new Promise((resolve, reject) => {
        paypal.payment.create(paymentData, (error, payment) => {
          if (error) {
            reject(error);
          } else {
            resolve(payment);
          }
        });
      });
    };

    const paypalPayment = await createPayment(payment);

    // Find approval URL
    const approvalUrl = paypalPayment.links.find(link => link.rel === 'approval_url');

    res.status(200).json({
      success: true,
      data: {
        paymentId: paypalPayment.id,
        approvalUrl: approvalUrl.href,
        payment: paypalPayment,
      },
    });
  } catch (error) {
    console.error('PayPal payment error:', error);
    res.status(500).json({ message: 'Payment failed', error: error.message });
  }
};

// @desc    Execute PayPal payment
// @route   POST /api/payments/execute-paypal-payment
// @access  Private
const executePayPalPayment = async (req, res) => {
  try {
    const { paymentId, payerId, bookingId } = req.body;

    const executePayment = (paymentId, payerId) => {
      return new Promise((resolve, reject) => {
        paypal.payment.execute(paymentId, { payer_id: payerId }, (error, payment) => {
          if (error) {
            reject(error);
          } else {
            resolve(payment);
          }
        });
      });
    };

    const payment = await executePayment(paymentId, payerId);

    // Update booking
    const booking = await Booking.findById(bookingId);
    if (booking) {
      booking.payment.status = 'completed';
      booking.payment.transactionId = paymentId;
      booking.payment.paymentDate = new Date();
      booking.status = 'confirmed';
      await booking.save();
    }

    res.status(200).json({
      success: true,
      data: {
        payment,
        booking,
      },
    });
  } catch (error) {
    console.error('PayPal execution error:', error);
    res.status(500).json({ message: 'Payment execution failed', error: error.message });
  }
};

// @desc    Get payment history
// @route   GET /api/payments/history
// @access  Private
const getPaymentHistory = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
      'payment.status': 'completed',
    })
      .populate('flight', 'flightNumber departureAirport arrivalAirport departureTime')
      .sort({ 'payment.paymentDate': -1 });

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Request refund
// @route   POST /api/payments/refund/:bookingId
// @access  Private
const requestRefund = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { reason } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking belongs to user
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if refund is possible
    if (booking.status !== 'confirmed') {
      return res.status(400).json({ message: 'Booking cannot be refunded' });
    }

    // Process Stripe refund if available
    if (booking.payment.transactionId && booking.payment.transactionId.startsWith('pi_')) {
      try {
        const refund = await stripe.refunds.create({
          payment_intent: booking.payment.transactionId,
          amount: Math.round(booking.finalPrice.amount * 90), // 90% refund
        });

        if (refund.status === 'succeeded') {
          booking.status = 'refunded';
          booking.refundAmount = booking.finalPrice.amount * 0.9;
          booking.cancellationReason = reason || 'User requested refund';
          booking.cancellationDate = new Date();
          await booking.save();
        }
      } catch (error) {
        console.error('Refund error:', error);
        return res.status(500).json({ message: 'Refund failed', error: error.message });
      }
    } else {
      // For other payment methods, just mark as refunded
      booking.status = 'refunded';
      booking.refundAmount = booking.finalPrice.amount * 0.9;
      booking.cancellationReason = reason || 'User requested refund';
      booking.cancellationDate = new Date();
      await booking.save();
    }

    // Increase available seats
    const flight = await Flight.findById(booking.flight);
    if (flight) {
      flight.availableSeats += booking.numberOfPassengers;
      await flight.save();
    }

    res.status(200).json({
      success: true,
      message: 'Refund processed successfully',
      data: booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createStripePayment,
  createPayPalPayment,
  executePayPalPayment,
  getPaymentHistory,
  requestRefund,
};
