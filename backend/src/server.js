const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Models
const User = require('./models/User');
const Flight = require('./models/Flight');
const Booking = require('./models/Booking');
const Subscriber = require('./models/Subscriber');
const Destination = require('./models/Destination');
const Blog = require('./models/Blog');
const ContactMessage = require('./models/ContactMessage');
const Airline = require('./models/Airline');
const Aircraft = require('./models/Aircraft');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============ SEED DATA ============
const seedData = async () => {
  try {
    // Users
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const adminPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin',
        email: 'admin@skyvoyager.com',
        password: adminPassword,
        role: 'admin',
        phone: '+1234567890',
        status: 'active',
        profilePicture: 'https://ui-avatars.com/api/?name=Admin&background=667eea&color=fff&size=100'
      });
      await User.create({
        name: 'John Doe',
        email: 'john@example.com',
        password: await bcrypt.hash('password123', 10),
        role: 'user',
        phone: '+1234567891',
        status: 'active',
        profilePicture: 'https://ui-avatars.com/api/?name=John+Doe&background=667eea&color=fff&size=100'
      });
      await User.create({
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: await bcrypt.hash('password123', 10),
        role: 'user',
        phone: '+1234567892',
        status: 'active',
        profilePicture: 'https://ui-avatars.com/api/?name=Jane+Smith&background=667eea&color=fff&size=100'
      });
      console.log('✅ Users seeded');
    }

    // Flights
    const flightCount = await Flight.countDocuments();
    if (flightCount === 0) {
      const flights = [
        // American Airlines
        { flightNumber: 'AA123', airline: 'American Airlines', airlineCode: 'AA', from: 'New York', to: 'London', departureTime: new Date('2026-07-01T10:00:00'), arrivalTime: new Date('2026-07-01T22:00:00'), price: 450, seats: 120, status: 'scheduled', duration: 420, stops: 0, rating: 4.5 },
        { flightNumber: 'AA456', airline: 'American Airlines', airlineCode: 'AA', from: 'New York', to: 'Paris', departureTime: new Date('2026-07-10T08:30:00'), arrivalTime: new Date('2026-07-10T21:00:00'), price: 520, seats: 95, status: 'scheduled', duration: 390, stops: 0, rating: 4.3 },
        { flightNumber: 'AA789', airline: 'American Airlines', airlineCode: 'AA', from: 'Los Angeles', to: 'Tokyo', departureTime: new Date('2026-07-15T11:00:00'), arrivalTime: new Date('2026-07-16T07:00:00'), price: 890, seats: 85, status: 'scheduled', duration: 720, stops: 1, rating: 4.2 },
        { flightNumber: 'AA234', airline: 'American Airlines', airlineCode: 'AA', from: 'Chicago', to: 'Rome', departureTime: new Date('2026-07-20T09:00:00'), arrivalTime: new Date('2026-07-20T21:30:00'), price: 580, seats: 100, status: 'scheduled', duration: 450, stops: 0, rating: 4.4 },
        { flightNumber: 'AA567', airline: 'American Airlines', airlineCode: 'AA', from: 'Miami', to: 'Dubai', departureTime: new Date('2026-07-25T07:00:00'), arrivalTime: new Date('2026-07-26T05:00:00'), price: 780, seats: 80, status: 'scheduled', duration: 660, stops: 1, rating: 4.1 },
        { flightNumber: 'AA890', airline: 'American Airlines', airlineCode: 'AA', from: 'Dallas', to: 'London', departureTime: new Date('2026-08-01T08:00:00'), arrivalTime: new Date('2026-08-01T21:00:00'), price: 490, seats: 110, status: 'scheduled', duration: 420, stops: 0, rating: 4.4 },
        
        // Delta Airlines
        { flightNumber: 'DL456', airline: 'Delta Airlines', airlineCode: 'DL', from: 'Los Angeles', to: 'Tokyo', departureTime: new Date('2026-07-15T12:30:00'), arrivalTime: new Date('2026-07-16T08:00:00'), price: 890, seats: 85, status: 'scheduled', duration: 720, stops: 1, rating: 4.2 },
        { flightNumber: 'DL789', airline: 'Delta Airlines', airlineCode: 'DL', from: 'Atlanta', to: 'London', departureTime: new Date('2026-07-20T09:00:00'), arrivalTime: new Date('2026-07-20T21:30:00'), price: 480, seats: 110, status: 'scheduled', duration: 390, stops: 0, rating: 4.4 },
        { flightNumber: 'DL123', airline: 'Delta Airlines', airlineCode: 'DL', from: 'New York', to: 'Rome', departureTime: new Date('2026-07-25T08:00:00'), arrivalTime: new Date('2026-07-25T21:00:00'), price: 550, seats: 100, status: 'scheduled', duration: 420, stops: 0, rating: 4.6 },
        { flightNumber: 'DL234', airline: 'Delta Airlines', airlineCode: 'DL', from: 'Boston', to: 'Paris', departureTime: new Date('2026-08-01T07:30:00'), arrivalTime: new Date('2026-08-01T20:00:00'), price: 510, seats: 95, status: 'scheduled', duration: 390, stops: 0, rating: 4.3 },
        { flightNumber: 'DL567', airline: 'Delta Airlines', airlineCode: 'DL', from: 'Seattle', to: 'Singapore', departureTime: new Date('2026-08-05T10:00:00'), arrivalTime: new Date('2026-08-06T06:00:00'), price: 850, seats: 78, status: 'scheduled', duration: 720, stops: 1, rating: 4.5 },
        { flightNumber: 'DL890', airline: 'Delta Airlines', airlineCode: 'DL', from: 'Detroit', to: 'London', departureTime: new Date('2026-08-10T09:00:00'), arrivalTime: new Date('2026-08-10T21:00:00'), price: 500, seats: 105, status: 'scheduled', duration: 420, stops: 0, rating: 4.3 },
        
        // United Airlines
        { flightNumber: 'UA789', airline: 'United Airlines', airlineCode: 'UA', from: 'Chicago', to: 'Paris', departureTime: new Date('2026-08-01T08:00:00'), arrivalTime: new Date('2026-08-01T20:30:00'), price: 620, seats: 95, status: 'delayed', duration: 510, stops: 0, rating: 4.0 },
        { flightNumber: 'UA234', airline: 'United Airlines', airlineCode: 'UA', from: 'San Francisco', to: 'Sydney', departureTime: new Date('2026-08-10T09:00:00'), arrivalTime: new Date('2026-08-11T08:00:00'), price: 950, seats: 80, status: 'scheduled', duration: 840, stops: 1, rating: 4.1 },
        { flightNumber: 'UA567', airline: 'United Airlines', airlineCode: 'UA', from: 'Denver', to: 'Tokyo', departureTime: new Date('2026-08-20T10:00:00'), arrivalTime: new Date('2026-08-21T06:00:00'), price: 820, seats: 90, status: 'scheduled', duration: 660, stops: 1, rating: 4.3 },
        { flightNumber: 'UA890', airline: 'United Airlines', airlineCode: 'UA', from: 'New York', to: 'Bangkok', departureTime: new Date('2026-08-25T11:00:00'), arrivalTime: new Date('2026-08-26T08:00:00'), price: 780, seats: 85, status: 'scheduled', duration: 690, stops: 1, rating: 4.2 },
        { flightNumber: 'UA345', airline: 'United Airlines', airlineCode: 'UA', from: 'Los Angeles', to: 'Barcelona', departureTime: new Date('2026-09-01T08:00:00'), arrivalTime: new Date('2026-09-01T20:00:00'), price: 650, seats: 92, status: 'scheduled', duration: 480, stops: 0, rating: 4.4 },
        { flightNumber: 'UA678', airline: 'United Airlines', airlineCode: 'UA', from: 'Washington DC', to: 'London', departureTime: new Date('2026-09-05T09:00:00'), arrivalTime: new Date('2026-09-05T21:00:00'), price: 510, seats: 100, status: 'scheduled', duration: 420, stops: 0, rating: 4.2 },
        
        // Emirates
        { flightNumber: 'EK234', airline: 'Emirates', airlineCode: 'EK', from: 'Dubai', to: 'Singapore', departureTime: new Date('2026-08-10T14:00:00'), arrivalTime: new Date('2026-08-11T02:00:00'), price: 750, seats: 110, status: 'scheduled', duration: 600, stops: 0, rating: 4.8 },
        { flightNumber: 'EK567', airline: 'Emirates', airlineCode: 'EK', from: 'Dubai', to: 'London', departureTime: new Date('2026-08-15T07:00:00'), arrivalTime: new Date('2026-08-15T17:00:00'), price: 680, seats: 100, status: 'scheduled', duration: 420, stops: 0, rating: 4.7 },
        { flightNumber: 'EK890', airline: 'Emirates', airlineCode: 'EK', from: 'Dubai', to: 'Tokyo', departureTime: new Date('2026-08-25T08:00:00'), arrivalTime: new Date('2026-08-26T06:00:00'), price: 890, seats: 85, status: 'scheduled', duration: 720, stops: 0, rating: 4.9 },
        { flightNumber: 'EK123', airline: 'Emirates', airlineCode: 'EK', from: 'Dubai', to: 'Paris', departureTime: new Date('2026-09-01T09:00:00'), arrivalTime: new Date('2026-09-01T20:00:00'), price: 590, seats: 95, status: 'scheduled', duration: 420, stops: 0, rating: 4.6 },
        { flightNumber: 'EK456', airline: 'Emirates', airlineCode: 'EK', from: 'Dubai', to: 'New York', departureTime: new Date('2026-09-05T07:00:00'), arrivalTime: new Date('2026-09-05T19:00:00'), price: 720, seats: 90, status: 'scheduled', duration: 480, stops: 0, rating: 4.7 },
        { flightNumber: 'EK789', airline: 'Emirates', airlineCode: 'EK', from: 'Dubai', to: 'Sydney', departureTime: new Date('2026-09-10T08:00:00'), arrivalTime: new Date('2026-09-11T06:00:00'), price: 850, seats: 88, status: 'scheduled', duration: 660, stops: 0, rating: 4.8 },
        
        // British Airways
        { flightNumber: 'BA567', airline: 'British Airways', airlineCode: 'BA', from: 'London', to: 'New York', departureTime: new Date('2026-08-15T09:00:00'), arrivalTime: new Date('2026-08-15T17:30:00'), price: 520, seats: 78, status: 'scheduled', duration: 450, stops: 0, rating: 4.3 },
        { flightNumber: 'BA234', airline: 'British Airways', airlineCode: 'BA', from: 'London', to: 'Paris', departureTime: new Date('2026-08-20T06:30:00'), arrivalTime: new Date('2026-08-20T10:00:00'), price: 320, seats: 120, status: 'scheduled', duration: 120, stops: 0, rating: 4.1 },
        { flightNumber: 'BA789', airline: 'British Airways', airlineCode: 'BA', from: 'London', to: 'Sydney', departureTime: new Date('2026-09-01T10:00:00'), arrivalTime: new Date('2026-09-02T09:00:00'), price: 980, seats: 75, status: 'scheduled', duration: 840, stops: 1, rating: 4.4 },
        { flightNumber: 'BA345', airline: 'British Airways', airlineCode: 'BA', from: 'London', to: 'Dubai', departureTime: new Date('2026-09-05T08:00:00'), arrivalTime: new Date('2026-09-05T18:00:00'), price: 590, seats: 88, status: 'scheduled', duration: 420, stops: 0, rating: 4.5 },
        { flightNumber: 'BA678', airline: 'British Airways', airlineCode: 'BA', from: 'London', to: 'Bangkok', departureTime: new Date('2026-09-10T09:00:00'), arrivalTime: new Date('2026-09-11T07:00:00'), price: 720, seats: 82, status: 'scheduled', duration: 600, stops: 0, rating: 4.3 },
        { flightNumber: 'BA890', airline: 'British Airways', airlineCode: 'BA', from: 'London', to: 'Tokyo', departureTime: new Date('2026-09-15T08:00:00'), arrivalTime: new Date('2026-09-16T06:00:00'), price: 850, seats: 80, status: 'scheduled', duration: 660, stops: 0, rating: 4.4 },
        
        // Singapore Airlines
        { flightNumber: 'SQ321', airline: 'Singapore Airlines', airlineCode: 'SQ', from: 'Singapore', to: 'Sydney', departureTime: new Date('2026-08-20T08:30:00'), arrivalTime: new Date('2026-08-20T18:00:00'), price: 680, seats: 92, status: 'scheduled', duration: 570, stops: 0, rating: 4.7 },
        { flightNumber: 'SQ456', airline: 'Singapore Airlines', airlineCode: 'SQ', from: 'Singapore', to: 'London', departureTime: new Date('2026-08-25T09:00:00'), arrivalTime: new Date('2026-08-25T20:00:00'), price: 750, seats: 88, status: 'scheduled', duration: 540, stops: 0, rating: 4.8 },
        { flightNumber: 'SQ789', airline: 'Singapore Airlines', airlineCode: 'SQ', from: 'Singapore', to: 'Tokyo', departureTime: new Date('2026-09-05T07:00:00'), arrivalTime: new Date('2026-09-05T17:00:00'), price: 620, seats: 95, status: 'scheduled', duration: 480, stops: 0, rating: 4.6 },
        { flightNumber: 'SQ234', airline: 'Singapore Airlines', airlineCode: 'SQ', from: 'Singapore', to: 'New York', departureTime: new Date('2026-09-10T10:00:00'), arrivalTime: new Date('2026-09-11T08:00:00'), price: 850, seats: 80, status: 'scheduled', duration: 720, stops: 0, rating: 4.7 },
        { flightNumber: 'SQ567', airline: 'Singapore Airlines', airlineCode: 'SQ', from: 'Singapore', to: 'Paris', departureTime: new Date('2026-09-15T08:00:00'), arrivalTime: new Date('2026-09-15T19:00:00'), price: 690, seats: 85, status: 'scheduled', duration: 480, stops: 0, rating: 4.5 },
        { flightNumber: 'SQ890', airline: 'Singapore Airlines', airlineCode: 'SQ', from: 'Singapore', to: 'Dubai', departureTime: new Date('2026-09-20T09:00:00'), arrivalTime: new Date('2026-09-20T18:00:00'), price: 620, seats: 90, status: 'scheduled', duration: 420, stops: 0, rating: 4.6 },
        
        // Lufthansa
        { flightNumber: 'LH123', airline: 'Lufthansa', airlineCode: 'LH', from: 'Frankfurt', to: 'New York', departureTime: new Date('2026-09-10T08:00:00'), arrivalTime: new Date('2026-09-10T15:00:00'), price: 490, seats: 105, status: 'scheduled', duration: 420, stops: 0, rating: 4.5 },
        { flightNumber: 'LH456', airline: 'Lufthansa', airlineCode: 'LH', from: 'Frankfurt', to: 'Tokyo', departureTime: new Date('2026-09-15T09:00:00'), arrivalTime: new Date('2026-09-16T07:00:00'), price: 850, seats: 82, status: 'scheduled', duration: 720, stops: 1, rating: 4.3 },
        { flightNumber: 'LH789', airline: 'Lufthansa', airlineCode: 'LH', from: 'Frankfurt', to: 'Dubai', departureTime: new Date('2026-09-20T07:00:00'), arrivalTime: new Date('2026-09-20T17:00:00'), price: 580, seats: 90, status: 'scheduled', duration: 420, stops: 0, rating: 4.4 },
        { flightNumber: 'LH234', airline: 'Lufthansa', airlineCode: 'LH', from: 'Frankfurt', to: 'Singapore', departureTime: new Date('2026-09-25T09:00:00'), arrivalTime: new Date('2026-09-26T06:00:00'), price: 720, seats: 85, status: 'scheduled', duration: 600, stops: 0, rating: 4.6 },
        { flightNumber: 'LH567', airline: 'Lufthansa', airlineCode: 'LH', from: 'Frankfurt', to: 'Bangkok', departureTime: new Date('2026-10-01T08:00:00'), arrivalTime: new Date('2026-10-02T06:00:00'), price: 680, seats: 88, status: 'scheduled', duration: 600, stops: 0, rating: 4.2 },
        { flightNumber: 'LH890', airline: 'Lufthansa', airlineCode: 'LH', from: 'Frankfurt', to: 'London', departureTime: new Date('2026-10-05T07:00:00'), arrivalTime: new Date('2026-10-05T10:00:00'), price: 350, seats: 120, status: 'scheduled', duration: 120, stops: 0, rating: 4.1 },
      ];
      await Flight.insertMany(flights);
      console.log(`✅ ${flights.length} Flights seeded`);
    }

    // Destinations
    const destCount = await Destination.countDocuments();
    if (destCount === 0) {
      const destinations = [
        { name: 'Paris', country: 'France', code: 'CDG', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400', price: 299, rating: 4.8, flights: 45 },
        { name: 'Tokyo', country: 'Japan', code: 'NRT', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400', price: 399, rating: 4.9, flights: 32 },
        { name: 'New York', country: 'USA', code: 'JFK', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400', price: 249, rating: 4.7, flights: 56 },
        { name: 'Dubai', country: 'UAE', code: 'DXB', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400', price: 349, rating: 4.8, flights: 38 },
        { name: 'London', country: 'UK', code: 'LHR', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400', price: 279, rating: 4.6, flights: 42 },
        { name: 'Sydney', country: 'Australia', code: 'SYD', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400', price: 450, rating: 4.7, flights: 28 },
        { name: 'Rome', country: 'Italy', code: 'FCO', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400', price: 320, rating: 4.5, flights: 35 },
        { name: 'Bangkok', country: 'Thailand', code: 'BKK', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400', price: 280, rating: 4.6, flights: 30 },
        { name: 'Singapore', country: 'Singapore', code: 'SIN', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400', price: 350, rating: 4.8, flights: 40 },
        { name: 'Barcelona', country: 'Spain', code: 'BCN', image: 'https://images.unsplash.com/photo-1583779457094-ab6f8352977e?w=400', price: 300, rating: 4.5, flights: 33 },
        { name: 'Istanbul', country: 'Turkey', code: 'IST', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400', price: 290, rating: 4.4, flights: 29 },
        { name: 'Maldives', country: 'Maldives', code: 'MLE', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400', price: 580, rating: 4.9, flights: 18 },
        { name: 'Bali', country: 'Indonesia', code: 'DPS', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400', price: 320, rating: 4.7, flights: 25 },
        { name: 'Amsterdam', country: 'Netherlands', code: 'AMS', image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=400', price: 310, rating: 4.5, flights: 30 },
        { name: 'Prague', country: 'Czech Republic', code: 'PRG', image: 'https://images.unsplash.com/photo-1541849546-216549ae8b3f?w=400', price: 270, rating: 4.4, flights: 22 },
        { name: 'Vienna', country: 'Austria', code: 'VIE', image: 'https://images.unsplash.com/photo-1514924013411-cbf5f9e7e7b6?w=400', price: 290, rating: 4.3, flights: 20 },
      ];
      await Destination.insertMany(destinations);
      console.log(`✅ ${destinations.length} Destinations seeded`);
    }

    // Blogs
    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      const blogs = [
        { 
          title: 'Top 10 Travel Destinations for 2026', 
          author: 'Travel Expert', 
          date: '2026-06-10', 
          excerpt: 'Discover the most amazing places to visit this year...',
          category: 'Destinations',
          image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
          content: 'Paris has always been a top destination for travelers worldwide. The Eiffel Tower, Louvre Museum, and charming cafes make it a must-visit. Tokyo offers a perfect blend of tradition and technology, with its ancient temples and neon-lit streets. New York City never sleeps, with Broadway shows, Central Park, and world-class dining. Dubai showcases luxury with its stunning architecture and desert adventures. London\'s rich history, royal palaces, and vibrant culture attract millions. Sydney\'s beautiful harbor, opera house, and beaches are iconic. Rome\'s ancient ruins and delicious cuisine make it unforgettable. Bangkok\'s street food and temples offer a unique experience. Singapore\'s Gardens by the Bay and Marina Bay Sands are breathtaking. Barcelona\'s architecture by Gaudi and Mediterranean beaches are stunning.'
        },
        { 
          title: 'How to Find Cheap Flights', 
          author: 'Flight Guru', 
          date: '2026-06-08', 
          excerpt: 'Tips and tricks to save money on your next flight...',
          category: 'Travel Tips',
          image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
          content: 'Finding cheap flights requires strategy and flexibility. Book in advance, typically 2-3 months before your trip. Use incognito mode when searching to avoid price hikes. Be flexible with your travel dates - mid-week flights are often cheaper. Consider nearby airports for better deals. Sign up for price alerts from multiple airlines. Use flight comparison websites to find the best rates. Travel during off-peak seasons for significant savings. Consider budget airlines for shorter routes. Book connecting flights instead of direct ones for cheaper options.'
        },
        { 
          title: 'The Ultimate Travel Guide', 
          author: 'Wanderlust', 
          date: '2026-06-05', 
          excerpt: 'Everything you need to know before your next adventure...',
          category: 'Travel Guides',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
          content: 'Before you travel, research your destination thoroughly. Learn about local customs and traditions. Pack light but smart - bring versatile clothing that can be layered. Always carry a portable charger and universal adapter. Download offline maps and translation apps. Purchase travel insurance for peace of mind. Keep important documents in a secure place. Learn basic phrases in the local language. Respect local culture and dress codes. Try local cuisine for an authentic experience.'
        }
      ];
      await Blog.insertMany(blogs);
      console.log(`✅ ${blogs.length} Blogs seeded`);
    }

    // Bookings
    const bookingCount = await Booking.countDocuments();
    if (bookingCount === 0) {
      await Booking.create([
        { userId: 1, flightId: 1, user: 'Admin', flight: 'AA123', date: '2026-07-01', status: 'confirmed', amount: 450, passengers: 2 },
        { userId: 2, flightId: 2, user: 'John Doe', flight: 'AA456', date: '2026-07-10', status: 'pending', amount: 520, passengers: 1 },
        { userId: 3, flightId: 3, user: 'Jane Smith', flight: 'AA789', date: '2026-07-15', status: 'confirmed', amount: 890, passengers: 3 },
      ]);
      console.log('✅ Bookings seeded');
    }

    // ============ SEED AIRLINES ============
    const airlineCount = await Airline.countDocuments();
    if (airlineCount === 0) {
      const airlines = [
        { name: 'American Airlines', code: 'AA', logo: 'https://airlinestream.dev/api/v1/logos/AA/s/64x64.png', country: 'USA', alliance: 'oneworld', hub: 'Dallas', fleet: 950, founded: 1930 },
        { name: 'Delta Airlines', code: 'DL', logo: 'https://airlinestream.dev/api/v1/logos/DL/s/64x64.png', country: 'USA', alliance: 'SkyTeam', hub: 'Atlanta', fleet: 800, founded: 1924 },
        { name: 'United Airlines', code: 'UA', logo: 'https://airlinestream.dev/api/v1/logos/UA/s/64x64.png', country: 'USA', alliance: 'Star Alliance', hub: 'Chicago', fleet: 820, founded: 1926 },
        { name: 'British Airways', code: 'BA', logo: 'https://airlinestream.dev/api/v1/logos/BA/s/64x64.png', country: 'UK', alliance: 'oneworld', hub: 'London', fleet: 280, founded: 1974 },
        { name: 'Emirates', code: 'EK', logo: 'https://airlinestream.dev/api/v1/logos/EK/s/64x64.png', country: 'UAE', alliance: 'none', hub: 'Dubai', fleet: 260, founded: 1985 },
        { name: 'Singapore Airlines', code: 'SQ', logo: 'https://airlinestream.dev/api/v1/logos/SQ/s/64x64.png', country: 'Singapore', alliance: 'Star Alliance', hub: 'Singapore', fleet: 150, founded: 1972 },
        { name: 'Lufthansa', code: 'LH', logo: 'https://airlinestream.dev/api/v1/logos/LH/s/64x64.png', country: 'Germany', alliance: 'Star Alliance', hub: 'Frankfurt', fleet: 300, founded: 1953 },
        { name: 'Qatar Airways', code: 'QR', logo: 'https://airlinestream.dev/api/v1/logos/QR/s/64x64.png', country: 'Qatar', alliance: 'oneworld', hub: 'Doha', fleet: 200, founded: 1993 },
      ];
      await Airline.insertMany(airlines);
      console.log(`✅ ${airlines.length} Airlines seeded`);
    }

    // ============ SEED AIRCRAFT ============
    const aircraftCount = await Aircraft.countDocuments();
    if (aircraftCount === 0) {
      const aircraft = [
        { name: 'Boeing 737-800', manufacturer: 'Boeing', type: 'Commercial', capacity: 189, range: 5765, speed: 842 },
        { name: 'Boeing 777-300ER', manufacturer: 'Boeing', type: 'Commercial', capacity: 396, range: 13650, speed: 905 },
        { name: 'Boeing 787-9 Dreamliner', manufacturer: 'Boeing', type: 'Commercial', capacity: 290, range: 14140, speed: 903 },
        { name: 'Airbus A320neo', manufacturer: 'Airbus', type: 'Commercial', capacity: 180, range: 6300, speed: 840 },
        { name: 'Airbus A380', manufacturer: 'Airbus', type: 'Commercial', capacity: 853, range: 14800, speed: 903 },
        { name: 'Airbus A350-900', manufacturer: 'Airbus', type: 'Commercial', capacity: 350, range: 15000, speed: 903 },
      ];
      await Aircraft.insertMany(aircraft);
      console.log(`✅ ${aircraft.length} Aircraft seeded`);
    }

    console.log('✅ Database seeded successfully');
  } catch (error) {
    console.error('❌ Seed error:', error);
  }
};

// ============ HEALTH CHECK ============
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// ============ AUTH ROUTES ============
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({
      success: true,
      token: 'mock-token-' + Date.now(),
      user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone, profilePicture: user.profilePicture }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (await User.findOne({ email })) return res.status(400).json({ message: 'Email already exists' });
    const user = new User({ name, email, password, phone: phone || '', profilePicture: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=667eea&color=fff&size=100` });
    await user.save();
    res.json({ success: true, message: 'User registered' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// ============ USER ROUTES ============
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ success: true, data: users });
  } catch (error) {
    console.error('❌ Get users error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/users/me', async (req, res) => {
  try {
    const user = await User.findOne().select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.put('/api/users/me', async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const user = await User.findOne();
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (email && email !== user.email) {
      const existing = await User.findOne({ email, _id: { $ne: user._id } });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already exists' });
      }
    }
    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    await user.save();
    const userData = user.toObject();
    delete userData.password;
    res.json({ success: true, data: userData, message: 'Profile updated' });
  } catch (error) {
    console.error('❌ Update profile error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, email, phone, role, status } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name and email are required' 
      });
    }
    
    if (await User.findOne({ email })) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email already exists' 
      });
    }

    const user = new User({
      name,
      email,
      password: 'password123',
      phone: phone || '',
      role: role || 'user',
      status: status || 'active',
      profilePicture: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=667eea&color=fff&size=100`
    });
    
    await user.save();
    const userData = user.toObject();
    delete userData.password;

    res.json({ 
      success: true, 
      data: userData, 
      message: 'User created successfully' 
    });
  } catch (error) {
    console.error('❌ Create user error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const { name, email, phone, role, status } = req.body;
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    if (email && email !== user.email) {
      const existing = await User.findOne({ email, _id: { $ne: user._id } });
      if (existing) {
        return res.status(400).json({ 
          success: false, 
          message: 'Email already exists' 
        });
      }
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (role) user.role = role;
    if (status) user.status = status;
    
    await user.save();
    const userData = user.toObject();
    delete userData.password;

    res.json({ 
      success: true, 
      data: userData, 
      message: 'User updated successfully' 
    });
  } catch (error) {
    console.error('❌ Update user error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }
    res.json({ 
      success: true, 
      message: 'User deleted successfully' 
    });
  } catch (error) {
    console.error('❌ Delete user error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

// ============ FLIGHT ROUTES ============
app.get('/api/flights', async (req, res) => {
  try {
    const flights = await Flight.find().sort({ createdAt: -1 });
    res.json({ success: true, data: flights });
  } catch (error) {
    console.error('❌ Get flights error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/flights/airlines', async (req, res) => {
  try {
    const flights = await Flight.find();
    const airlineMap = {};
    
    if (flights.length === 0) {
      const defaultAirlines = [
        { id: 1, name: 'American Airlines', code: 'AA', logo: 'https://airlinestream.dev/api/v1/logos/AA/s/64x64.png', country: 'USA', alliance: 'oneworld' },
        { id: 2, name: 'Delta Airlines', code: 'DL', logo: 'https://airlinestream.dev/api/v1/logos/DL/s/64x64.png', country: 'USA', alliance: 'SkyTeam' },
        { id: 3, name: 'United Airlines', code: 'UA', logo: 'https://airlinestream.dev/api/v1/logos/UA/s/64x64.png', country: 'USA', alliance: 'Star Alliance' },
        { id: 4, name: 'British Airways', code: 'BA', logo: 'https://airlinestream.dev/api/v1/logos/BA/s/64x64.png', country: 'UK', alliance: 'oneworld' },
        { id: 5, name: 'Emirates', code: 'EK', logo: 'https://airlinestream.dev/api/v1/logos/EK/s/64x64.png', country: 'UAE', alliance: 'none' },
        { id: 6, name: 'Singapore Airlines', code: 'SQ', logo: 'https://airlinestream.dev/api/v1/logos/SQ/s/64x64.png', country: 'Singapore', alliance: 'Star Alliance' },
        { id: 7, name: 'Lufthansa', code: 'LH', logo: 'https://airlinestream.dev/api/v1/logos/LH/s/64x64.png', country: 'Germany', alliance: 'Star Alliance' },
        { id: 8, name: 'Qatar Airways', code: 'QR', logo: 'https://airlinestream.dev/api/v1/logos/QR/s/64x64.png', country: 'Qatar', alliance: 'oneworld' },
        { id: 9, name: 'Air France', code: 'AF', logo: 'https://airlinestream.dev/api/v1/logos/AF/s/64x64.png', country: 'France', alliance: 'SkyTeam' },
        { id: 10, name: 'KLM', code: 'KL', logo: 'https://airlinestream.dev/api/v1/logos/KL/s/64x64.png', country: 'Netherlands', alliance: 'SkyTeam' },
        { id: 11, name: 'Turkish Airlines', code: 'TK', logo: 'https://airlinestream.dev/api/v1/logos/TK/s/64x64.png', country: 'Turkey', alliance: 'Star Alliance' },
        { id: 12, name: 'Etihad Airways', code: 'EY', logo: 'https://airlinestream.dev/api/v1/logos/EY/s/64x64.png', country: 'UAE', alliance: 'none' },
        { id: 13, name: 'Virgin Atlantic', code: 'VS', logo: 'https://airlinestream.dev/api/v1/logos/VS/s/64x64.png', country: 'UK', alliance: 'none' },
        { id: 14, name: 'Air Canada', code: 'AC', logo: 'https://airlinestream.dev/api/v1/logos/AC/s/64x64.png', country: 'Canada', alliance: 'Star Alliance' },
        { id: 15, name: 'Japan Airlines', code: 'JL', logo: 'https://airlinestream.dev/api/v1/logos/JL/s/64x64.png', country: 'Japan', alliance: 'oneworld' },
        { id: 16, name: 'Korean Air', code: 'KE', logo: 'https://airlinestream.dev/api/v1/logos/KE/s/64x64.png', country: 'South Korea', alliance: 'SkyTeam' },
        { id: 17, name: 'Cathay Pacific', code: 'CX', logo: 'https://airlinestream.dev/api/v1/logos/CX/s/64x64.png', country: 'Hong Kong', alliance: 'oneworld' },
        { id: 18, name: 'Thai Airways', code: 'TG', logo: 'https://airlinestream.dev/api/v1/logos/TG/s/64x64.png', country: 'Thailand', alliance: 'Star Alliance' },
        { id: 19, name: 'Malaysia Airlines', code: 'MH', logo: 'https://airlinestream.dev/api/v1/logos/MH/s/64x64.png', country: 'Malaysia', alliance: 'oneworld' },
        { id: 20, name: 'Qantas', code: 'QF', logo: 'https://airlinestream.dev/api/v1/logos/QF/s/64x64.png', country: 'Australia', alliance: 'oneworld' }
      ];
      return res.json({ success: true, data: defaultAirlines });
    }
    
    flights.forEach(f => {
      if (!airlineMap[f.airlineCode]) {
        airlineMap[f.airlineCode] = {
          id: Object.keys(airlineMap).length + 1,
          name: f.airline,
          code: f.airlineCode,
          logo: `https://airlinestream.dev/api/v1/logos/${f.airlineCode}/s/64x64.png`,
          country: f.airline === 'Emirates' ? 'UAE' : 
                   f.airline === 'Singapore Airlines' ? 'Singapore' :
                   f.airline === 'Lufthansa' ? 'Germany' :
                   f.airline === 'British Airways' ? 'UK' : 'USA',
          alliance: f.airlineCode === 'AA' || f.airlineCode === 'BA' ? 'oneworld' :
                     f.airlineCode === 'DL' ? 'SkyTeam' :
                     f.airlineCode === 'UA' || f.airlineCode === 'SQ' || f.airlineCode === 'LH' ? 'Star Alliance' : '-',
          hub: f.from
        };
      }
    });
    
    res.json({ success: true, data: Object.values(airlineMap) });
  } catch (error) {
    console.error('Error fetching airlines:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============ AIRLINE DETAILS ROUTE ============
app.get('/api/airlines/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    // Get all airlines
    const airlinesResponse = await fetch(`${req.protocol}://${req.get('host')}/api/flights/airlines`);
    const airlinesData = await airlinesResponse.json();
    const airlines = airlinesData.data || [];
    
    const airline = airlines.find(a => a.id === id);
    
    if (!airline) {
      return res.status(404).json({ success: false, message: 'Airline not found' });
    }
    
    // Get flights for this airline
    const flights = await Flight.find({ airlineCode: airline.code });
    
    // Get unique destinations
    const destinations = [...new Set(flights.map(f => f.to))];
    
    // Create routes with proper data
    const routes = flights.map(f => ({ 
      from: f.from, 
      to: f.to, 
      flightNumber: f.flightNumber,
      price: f.price,
      duration: f.duration
    }));
    
    // Get unique routes (remove duplicates)
    const uniqueRoutes = [];
    const routeSet = new Set();
    routes.forEach(route => {
      const key = `${route.from}-${route.to}`;
      if (!routeSet.has(key)) {
        routeSet.add(key);
        uniqueRoutes.push(route);
      }
    });
    
    res.json({
      success: true,
      data: {
        ...airline,
        totalFlights: flights.length,
        destinations: destinations.length,
        destinationList: destinations,
        routes: uniqueRoutes.slice(0, 6),
        fleet: airline.fleet || Math.floor(Math.random() * 200) + 100,
        founded: airline.founded || Math.floor(Math.random() * 50) + 1970,
        rating: airline.rating || (4 + Math.random() * 0.9).toFixed(1)
      }
    });
  } catch (error) {
    console.error('Error fetching airline details:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============ SEARCH ROUTE ============
app.get('/api/flights/search', async (req, res) => {
  try {
    const { from, to, query } = req.query;
    let searchQuery = {};
    
    console.log('🔍 Searching with:', { from, to, query });
    
    if (query && query.trim()) {
      const searchTerm = query.trim();
      searchQuery = {
        $or: [
          { from: { $regex: searchTerm, $options: 'i' } },
          { to: { $regex: searchTerm, $options: 'i' } },
          { airline: { $regex: searchTerm, $options: 'i' } },
          { flightNumber: { $regex: searchTerm, $options: 'i' } }
        ]
      };
    } else {
      if (from && from.trim()) {
        searchQuery.from = { $regex: from.trim(), $options: 'i' };
      }
      if (to && to.trim()) {
        searchQuery.to = { $regex: to.trim(), $options: 'i' };
      }
    }
    
    console.log('🔍 Search query:', JSON.stringify(searchQuery));
    
    let flights = await Flight.find(searchQuery);
    console.log(`✅ Found ${flights.length} flights`);
    
    if (flights.length === 0 && !query) {
      const allFlights = await Flight.find();
      console.log(`📊 Total flights in DB: ${allFlights.length}`);
      return res.json({ success: true, data: allFlights });
    }
    
    res.json({ success: true, data: flights });
  } catch (error) {
    console.error('❌ Search error:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// ============ FLIGHT CRUD ============
app.post('/api/flights', async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.json({ success: true, data: flight, message: 'Flight created successfully' });
  } catch (error) {
    console.error('❌ Create flight error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

app.put('/api/flights/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found' });
    }
    res.json({ success: true, data: flight, message: 'Flight updated successfully' });
  } catch (error) {
    console.error('❌ Update flight error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

app.delete('/api/flights/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndDelete(req.params.id);
    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found' });
    }
    res.json({ success: true, message: 'Flight deleted successfully' });
  } catch (error) {
    console.error('❌ Delete flight error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

// ============ BOOKING ROUTES ============
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (error) {
    console.error('❌ Get bookings error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const { userId, flightId, user, flight, date, status, amount, passengers } = req.body;
    
    console.log('📝 Booking request:', { userId, flightId, user, flight, date, status, amount, passengers });
    
    if (!user || !flight || !date || !amount) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields: user, flight, date, amount are required' 
      });
    }

    const bookingData = {
      user: user,
      flight: flight,
      date: date,
      status: status || 'pending',
      amount: parseFloat(amount) || 0,
      passengers: parseInt(passengers) || 1
    };

    if (userId && userId.toString().match(/^[0-9a-fA-F]{24}$/)) {
      bookingData.userId = userId;
    }
    if (flightId && flightId.toString().match(/^[0-9a-fA-F]{24}$/)) {
      bookingData.flightId = flightId;
    }

    const booking = new Booking(bookingData);
    await booking.save();
    
    console.log('✅ Booking created:', booking);
    
    res.json({ 
      success: true, 
      data: booking, 
      message: 'Booking created successfully!' 
    });
  } catch (error) {
    console.error('❌ Booking error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false, 
        message: 'Booking reference conflict. Please try again.' 
      });
    }
    
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

app.put('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, data: booking, message: 'Booking updated successfully' });
  } catch (error) {
    console.error('❌ Update booking error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    console.error('❌ Delete booking error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

// ============ DESTINATION ROUTES ============
app.get('/api/destinations', async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.json({ success: true, data: destinations });
  } catch (error) {
    console.error('❌ Get destinations error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/destinations/:id', async (req, res) => {
  try {
    const id = req.params.id;
    let destination = null;
    
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      destination = await Destination.findById(id);
    } else {
      destination = await Destination.findOne({ id: parseInt(id) });
    }
    
    if (!destination) {
      destination = await Destination.findOne({ 
        name: { $regex: id, $options: 'i' } 
      });
    }
    
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    
    const flights = await Flight.find({ 
      $or: [
        { to: { $regex: destination.name, $options: 'i' } },
        { to: destination.code }
      ]
    });
    
    res.json({
      success: true,
      data: {
        ...destination.toObject(),
        flightCount: flights.length,
        flightList: flights.slice(0, 5),
        bestTime: 'April to October',
        language: destination.country === 'France' ? 'French' :
                  destination.country === 'Japan' ? 'Japanese' :
                  destination.country === 'USA' ? 'English' :
                  destination.country === 'UAE' ? 'Arabic' :
                  destination.country === 'UK' ? 'English' :
                  destination.country === 'Australia' ? 'English' :
                  destination.country === 'Italy' ? 'Italian' :
                  destination.country === 'Thailand' ? 'Thai' :
                  destination.country === 'Singapore' ? 'English, Mandarin' :
                  destination.country === 'Spain' ? 'Spanish' : 'Local',
        currency: destination.country === 'France' ? 'EUR' :
                  destination.country === 'Japan' ? 'JPY' :
                  destination.country === 'USA' ? 'USD' :
                  destination.country === 'UAE' ? 'AED' :
                  destination.country === 'UK' ? 'GBP' :
                  destination.country === 'Australia' ? 'AUD' :
                  destination.country === 'Italy' ? 'EUR' :
                  destination.country === 'Thailand' ? 'THB' :
                  destination.country === 'Singapore' ? 'SGD' :
                  destination.country === 'Spain' ? 'EUR' : 'USD',
        description: `${destination.name} is a beautiful destination in ${destination.country}. Known for its stunning landscapes, rich cultural heritage, and warm hospitality.`
      }
    });
  } catch (error) {
    console.error('Error fetching destination details:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============ BLOG ROUTES ============
app.get('/api/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json({ success: true, data: blogs });
  } catch (error) {
    console.error('❌ Get blogs error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' });
    }
    res.json({ success: true, data: blog });
  } catch (error) {
    console.error('❌ Get blog error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.post('/api/blogs', async (req, res) => {
  try {
    const blog = new Blog(req.body);
    await blog.save();
    res.json({ success: true, data: blog, message: 'Blog created successfully' });
  } catch (error) {
    console.error('❌ Create blog error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

app.put('/api/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' });
    }
    res.json({ success: true, data: blog, message: 'Blog updated successfully' });
  } catch (error) {
    console.error('❌ Update blog error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

app.delete('/api/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' });
    }
    res.json({ success: true, message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('❌ Delete blog error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

// ============ CONTACT ROUTES ============
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    const contact = new ContactMessage({
      name,
      email,
      subject,
      message,
      status: 'pending',
      createdAt: new Date()
    });
    
    await contact.save();
    
    console.log('✅ Contact message saved:', contact);
    
    res.json({ 
      success: true, 
      message: 'Message sent successfully! We will get back to you soon.' 
    });
  } catch (error) {
    console.error('❌ Contact error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

app.get('/api/contact', async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (error) {
    console.error('❌ Get contact error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============ SUBSCRIBER ROUTES ============
app.post('/api/subscribe', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });
    if (await Subscriber.findOne({ email })) {
      return res.status(400).json({ success: false, message: 'Already subscribed' });
    }
    const subscriber = new Subscriber({ email });
    await subscriber.save();
    res.json({ success: true, message: 'Subscribed successfully' });
  } catch (error) {
    console.error('❌ Subscribe error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

app.get('/api/subscribers', async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ subscribedAt: -1 });
    res.json({ success: true, data: subscribers });
  } catch (error) {
    console.error('❌ Get subscribers error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============ ADMIN STATS ============
app.get('/api/admin/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalFlights = await Flight.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalSubscribers = await Subscriber.countDocuments();
    const bookings = await Booking.find({ status: 'confirmed' });
    const totalRevenue = bookings.reduce((sum, b) => sum + b.amount, 0);
    const recentBookings = await Booking.find().sort({ createdAt: -1 }).limit(10);
    res.json({
      success: true,
      data: { totalUsers, totalFlights, totalBookings, totalSubscribers, totalRevenue, recentBookings }
    });
  } catch (error) {
    console.error('❌ Admin stats error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ============ DEBUG ROUTE ============
app.get('/api/debug/flights', async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json({ 
      total: flights.length, 
      flights: flights.map(f => ({ 
        from: f.from, 
        to: f.to, 
        airline: f.airline,
        flightNumber: f.flightNumber 
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ CONNECT TO MONGODB ============
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    await seedData();
    const flightCount = await Flight.countDocuments();
    const destCount = await Destination.countDocuments();
    const blogCount = await Blog.countDocuments();
    const airlineCount = await Airline.countDocuments();
    const aircraftCount = await Aircraft.countDocuments();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`👤 Admin: admin@skyvoyager.com / admin123`);
      console.log(`✈️ Flights: ${flightCount}`);
      console.log(`🌍 Destinations: ${destCount}`);
      console.log(`📝 Blogs: ${blogCount}`);
      console.log(`🏢 Airlines: ${airlineCount}`);
      console.log(`✈️ Aircraft: ${aircraftCount}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });