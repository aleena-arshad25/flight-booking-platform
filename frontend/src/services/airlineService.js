const axios = require('axios');

class AirlineService {
  constructor() {
    // Using free airline data API (AirlineFYI) [citation:1]
    this.baseURL = 'https://airlinefyi.com/api/v1';
  }

  // Fetch real airline data by IATA code
  async getAirlineByCode(iataCode) {
    try {
      const response = await axios.get(`${this.baseURL}/airlines/?search=${iataCode}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching airline:', error);
      return null;
    }
  }

  // Search airlines by name or code
  async searchAirlines(query) {
    try {
      const response = await axios.get(`${this.baseURL}/search/?q=${query}`);
      return response.data;
    } catch (error) {
      console.error('Error searching airlines:', error);
      return [];
    }
  }

  // Get airlines by alliance (Star Alliance, SkyTeam, oneworld) [citation:1]
  async getAirlinesByAlliance(alliance) {
    try {
      const response = await axios.get(`${this.baseURL}/airlines/?alliance=${alliance}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching alliance airlines:', error);
      return [];
    }
  }

  // Get all airline alliances
  async getAlliances() {
    try {
      const response = await axios.get(`${this.baseURL}/alliances/`);
      return response.data;
    } catch (error) {
      console.error('Error fetching alliances:', error);
      return [];
    }
  }

  // Get airline details with fleet info
  async getAirlineDetails(slug) {
    try {
      const response = await axios.get(`${this.baseURL}/airlines/${slug}/`);
      return response.data;
    } catch (error) {
      console.error('Error fetching airline details:', error);
      return null;
    }
  }

  // Generate mock flight data (for demonstration)
  generateMockFlights(from, to, date) {
    const airlines = [
      { name: 'American Airlines', code: 'AA', logo: '✈️' },
      { name: 'Delta Airlines', code: 'DL', logo: '✈️' },
      { name: 'United Airlines', code: 'UA', logo: '✈️' },
      { name: 'British Airways', code: 'BA', logo: '✈️' },
      { name: 'Emirates', code: 'EK', logo: '✈️' },
      { name: 'Singapore Airlines', code: 'SQ', logo: '✈️' },
      { name: 'Lufthansa', code: 'LH', logo: '✈️' },
      { name: 'Qatar Airways', code: 'QR', logo: '✈️' },
    ];

    const flights = [];
    const numFlights = Math.floor(Math.random() * 15) + 8;

    for (let i = 0; i < numFlights; i++) {
      const airline = airlines[Math.floor(Math.random() * airlines.length)];
      const hour = Math.floor(Math.random() * 24);
      const minute = Math.floor(Math.random() * 60);
      const duration = Math.floor(Math.random() * 480) + 120;
      const stops = Math.floor(Math.random() * 3);
      const price = Math.floor(Math.random() * 800) + 200;
      const availableSeats = Math.floor(Math.random() * 150) + 20;

      flights.push({
        id: `FL-${Date.now()}-${i}`,
        airline: airline,
        flightNumber: `${airline.code}${Math.floor(Math.random() * 9000) + 1000}`,
        from: from,
        to: to,
        departureTime: new Date(date).setHours(hour, minute, 0),
        arrivalTime: new Date(date).setHours((hour + Math.floor(duration / 60)) % 24, (minute + duration % 60) % 60, 0),
        duration: duration,
        stops: stops,
        price: price,
        currency: 'USD',
        availableSeats: availableSeats,
        cabinClass: ['economy', 'premium', 'business', 'first'][Math.floor(Math.random() * 4)],
        baggageAllowance: `${Math.floor(Math.random() * 20) + 20}kg`,
        amenities: ['WiFi', 'Entertainment', 'Power Outlets', 'Meals'].slice(0, Math.floor(Math.random() * 4) + 1),
        rating: (Math.random() * 2 + 3).toFixed(1),
      });
    }

    return flights.sort((a, b) => a.price - b.price);
  }
}

module.exports = new AirlineService();