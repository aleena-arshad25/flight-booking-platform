const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  code: { type: String, required: true },
  image: { type: String, default: '' },
  price: { type: Number, required: true },
  rating: { type: Number, default: 4.0 },
  flights: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Destination', destinationSchema);