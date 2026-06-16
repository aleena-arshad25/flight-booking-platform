const User = require('../models/User');
const Flight = require('../models/Flight');
const Booking = require('../models/Booking');
const Airline = require('../models/Airline');
const Aircraft = require('../models/Aircraft');
const Destination = require('../models/Destination');
const Blog = require('../models/Blog');
const Review = require('../models/Review');

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalFlights,
      totalBookings,
      totalRevenue,
      totalAirlines,
      totalAircraft,
      totalDestinations,
      totalBlogs,
      totalReviews,
      recentBookings,
    ] = await Promise.all([
      User.countDocuments(),
      Flight.countDocuments(),
      Booking.countDocuments(),
      Booking.aggregate([
        { $match: { status: 'confirmed' } },
        { $group: { _id: null, total: { $sum: '$finalPrice.amount' } } },
      ]),
      Airline.countDocuments(),
      Aircraft.countDocuments(),
      Destination.countDocuments(),
      Blog.countDocuments(),
      Review.countDocuments(),
      Booking.find()
        .populate('user', 'name email')
        .populate('flight', 'flightNumber departureAirport arrivalAirport')
        .sort({ createdAt: -1 })
        .limit(10),
    ]);

    // Monthly booking trends
    const monthlyTrends = await Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
          revenue: { $sum: '$finalPrice.amount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // User growth
    const userGrowth = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // Booking by status
    const bookingStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalFlights,
        totalBookings,
        totalRevenue: totalRevenue[0]?.total || 0,
        totalAirlines,
        totalAircraft,
        totalDestinations,
        totalBlogs,
        totalReviews,
        recentBookings,
        monthlyTrends,
        userGrowth,
        bookingStatus,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user analytics
// @route   GET /api/admin/users-analytics
// @access  Private/Admin
const getUserAnalytics = async (req, res) => {
  try {
    const userStats = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 },
        },
      },
    ]);

    const registrationStats = await User.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m', date: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        userStats,
        registrationStats,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get booking analytics
// @route   GET /api/admin/booking-analytics
// @access  Private/Admin
const getBookingAnalytics = async (req, res) => {
  try {
    const { period = 'monthly' } = req.query;

    let groupBy = {};
    if (period === 'daily') {
      groupBy = {
        year: { $year: '$createdAt' },
        month: { $month: '$createdAt' },
        day: { $dayOfMonth: '$createdAt' },
      };
    } else if (period === 'monthly') {
      groupBy = {
        year: { $year: '$createdAt' },
        month: { $month: '$createdAt' },
      };
    } else {
      groupBy = {
        year: { $year: '$createdAt' },
        quarter: { $ceil: { $divide: [{ $month: '$createdAt' }, 3] } },
      };
    }

    const bookingTrends = await Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 12)) },
        },
      },
      {
        $group: {
          _id: groupBy,
          count: { $sum: 1 },
          revenue: { $sum: '$finalPrice.amount' },
          averagePrice: { $avg: '$finalPrice.amount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.status(200).json({
      success: true,
      data: bookingTrends,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getStats,
  getUserAnalytics,
  getBookingAnalytics,
};
