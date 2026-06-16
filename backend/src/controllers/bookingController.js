const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const Coupon = require('../models/Coupon');
const { sendBookingConfirmationEmail } = require('../utils/sendEmail');

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const {
      flightId,
      passengers,
      cabinClass,
      specialRequests,
      couponCode,
    } = req.body;

    // Get flight
    const flight = await Flight.findById(flightId);
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    // Check availability
    const passengerCount = passengers.length;
    if (!flight.checkSeatAvailability(cabinClass, passengerCount)) {
      return res.status(400).json({ message: 'Seats not available' });
    }

    // Calculate total price
    const cabinPrice = flight.cabinClasses[cabinClass].price;
    let totalAmount = cabinPrice * passengerCount;

    // Apply coupon if provided
    let discountAmount = 0;
    let coupon = null;
    if (couponCode) {
      coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
      if (coupon && coupon.isValid(req.user._id, totalAmount)) {
        discountAmount = coupon.applyDiscount(totalAmount);
        totalAmount -= discountAmount;
      }
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      flight: flightId,
      passengers,
      cabinClass,
      numberOfPassengers: passengerCount,
      totalPrice: {
        amount: cabinPrice * passengerCount,
        currency: 'USD',
      },
      discountApplied: {
        amount: discountAmount,
        couponCode: coupon ? coupon.code : null,
      },
      finalPrice: {
        amount: totalAmount,
        currency: 'USD',
      },
      specialRequests,
      payment: {
        method: 'pending',
        status: 'pending',
      },
    });

    // Book seats
    await flight.bookSeats(cabinClass, passengerCount);

    // Update coupon usage
    if (coupon) {
      coupon.usedCount += 1;
      coupon.usedBy.push({
        user: req.user._id,
        booking: booking._id,
      });
      await coupon.save();
    }

    // Send confirmation email
    const user = req.user;
    const bookingDetails = {
      bookingId: booking.bookingReference,
      flightNumber: flight.flightNumber,
      departure: flight.departureAirport,
      arrival: flight.arrivalAirport,
      date: flight.departureTime,
      passengers: passengerCount,
      totalAmount: totalAmount,
    };
    await sendBookingConfirmationEmail(user.email, user.name, bookingDetails);

    res.status(201).json({
      success: true,
      data: booking,
      message: 'Booking created successfully',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all bookings for user
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('flight', 'flightNumber departureAirport arrivalAirport departureTime arrivalTime')
      .populate({
        path: 'flight',
        populate: {
          path: 'airline',
          select: 'name code logo',
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('flight')
      .populate({
        path: 'flight',
        populate: {
          path: 'airline',
          select: 'name code logo',
        },
      })
      .populate('user', 'name email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking belongs to user or user is admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const { reason } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking belongs to user
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    const cancelledBooking = await booking.cancel(reason || 'User cancelled booking');

    res.status(200).json({
      success: true,
      data: cancelledBooking,
      message: 'Booking cancelled successfully',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update booking status (Admin only)
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({
      success: true,
      data: booking,
      message: 'Booking status updated successfully',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get booking statistics (Admin only)
// @route   GET /api/bookings/stats
// @access  Private/Admin
const getBookingStats = async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments();
    const totalRevenue = await Booking.aggregate([
      { $match: { status: 'confirmed' } },
      { $group: { _id: null, total: { $sum: '$finalPrice.amount' } } },
    ]);
    const bookingByStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalBookings,
        totalRevenue: totalRevenue[0]?.total || 0,
        bookingByStatus,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createBooking,
  getBookings,
  getBooking,
  cancelBooking,
  updateBookingStatus,
  getBookingStats,
};
