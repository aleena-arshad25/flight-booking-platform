// Mock flights data
let flights = [
  { id: 1, flightNumber: 'AA123', airline: 'American Airlines', from: 'New York', to: 'London', departureTime: '2026-07-01T10:00:00', arrivalTime: '2026-07-01T22:00:00', price: 450, seats: 120, status: 'scheduled' },
  { id: 2, flightNumber: 'DL456', airline: 'Delta Airlines', from: 'Los Angeles', to: 'Tokyo', departureTime: '2026-07-15T12:30:00', arrivalTime: '2026-07-16T08:00:00', price: 890, seats: 85, status: 'scheduled' },
  { id: 3, flightNumber: 'UA789', airline: 'United Airlines', from: 'Chicago', to: 'Paris', departureTime: '2026-08-01T08:00:00', arrivalTime: '2026-08-01T20:30:00', price: 620, seats: 95, status: 'delayed' },
];

let nextFlightId = 4;

// @desc    Get all flights
// @route   GET /api/flights
// @access  Public
const getFlights = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: flights,
      count: flights.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single flight
// @route   GET /api/flights/:id
// @access  Public
const getFlight = async (req, res) => {
  try {
    const flight = flights.find(f => f.id === parseInt(req.params.id));
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }
    res.status(200).json({
      success: true,
      data: flight
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create flight (Admin only)
// @route   POST /api/flights
// @access  Private/Admin
const createFlight = async (req, res) => {
  try {
    const { flightNumber, airline, from, to, departureTime, arrivalTime, price, seats, status } = req.body;
    
    const newFlight = {
      id: nextFlightId++,
      flightNumber,
      airline,
      from,
      to,
      departureTime,
      arrivalTime,
      price: parseFloat(price),
      seats: parseInt(seats),
      status: status || 'scheduled'
    };

    flights.push(newFlight);
    res.status(201).json({
      success: true,
      data: newFlight,
      message: 'Flight created successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update flight (Admin only)
// @route   PUT /api/flights/:id
// @access  Private/Admin
const updateFlight = async (req, res) => {
  try {
    const flightId = parseInt(req.params.id);
    const { flightNumber, airline, from, to, departureTime, arrivalTime, price, seats, status } = req.body;
    
    let flight = flights.find(f => f.id === flightId);
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    flight = {
      ...flight,
      flightNumber: flightNumber || flight.flightNumber,
      airline: airline || flight.airline,
      from: from || flight.from,
      to: to || flight.to,
      departureTime: departureTime || flight.departureTime,
      arrivalTime: arrivalTime || flight.arrivalTime,
      price: price ? parseFloat(price) : flight.price,
      seats: seats ? parseInt(seats) : flight.seats,
      status: status || flight.status,
    };

    const index = flights.findIndex(f => f.id === flightId);
    flights[index] = flight;

    res.status(200).json({
      success: true,
      data: flight,
      message: 'Flight updated successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete flight (Admin only)
// @route   DELETE /api/flights/:id
// @access  Private/Admin
const deleteFlight = async (req, res) => {
  try {
    const flightId = parseInt(req.params.id);
    const flight = flights.find(f => f.id === flightId);
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    flights = flights.filter(f => f.id !== flightId);
    res.status(200).json({
      success: true,
      message: 'Flight deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Search flights
// @route   GET /api/flights/search
// @access  Public
const searchFlights = async (req, res) => {
  try {
    const { from, to, date } = req.query;
    let results = flights;

    if (from) {
      results = results.filter(f => f.from.toLowerCase().includes(from.toLowerCase()));
    }
    if (to) {
      results = results.filter(f => f.to.toLowerCase().includes(to.toLowerCase()));
    }
    if (date) {
      results = results.filter(f => f.departureTime.includes(date));
    }

    res.status(200).json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getFlights,
  getFlight,
  createFlight,
  updateFlight,
  deleteFlight,
  searchFlights,
};