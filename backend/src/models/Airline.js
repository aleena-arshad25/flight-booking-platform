const mongoose = require('mongoose');

const airlineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add airline name'],
    unique: true,
    trim: true,
  },
  code: {
    type: String,
    required: [true, 'Please add airline IATA code'],
    unique: true,
    uppercase: true,
    trim: true,
    minlength: 2,
    maxlength: 3,
  },
  logo: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    trim: true,
  },
  country: {
    type: String,
    required: [true, 'Please add country'],
    trim: true,
  },
  headquarters: {
    city: String,
    country: String,
    address: String,
  },
  founded: {
    type: Number,
    min: 1900,
  },
  fleetSize: {
    type: Number,
    min: 0,
    default: 0,
  },
  website: {
    type: String,
    match: [
      /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
      'Please add a valid URL',
    ],
  },
  contact: {
    email: String,
    phone: String,
    support: String,
  },
  alliance: {
    type: String,
    enum: ['star_alliance', 'one_world', 'sky_team', 'none'],
    default: 'none',
  },
  hubs: [{
    airport: String,
    city: String,
    country: String,
  }],
  services: {
    wifi: { type: Boolean, default: false },
    entertainment: { type: Boolean, default: false },
    meals: { type: Boolean, default: false },
    drinks: { type: Boolean, default: false },
    powerOutlets: { type: Boolean, default: false },
  },
  baggagePolicy: {
    checked: {
      weight: Number,
      pieces: Number,
    },
    carryOn: {
      weight: Number,
      pieces: Number,
    },
    additionalInfo: String,
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  socialMedia: {
    facebook: String,
    twitter: String,
    instagram: String,
    linkedin: String,
    youtube: String,
  },
}, {
  timestamps: true,
});

// Virtual for full headquarters
airlineSchema.virtual('headquartersFull').get(function () {
  if (!this.headquarters) return '';
  const parts = [this.headquarters.city, this.headquarters.country]
    .filter(Boolean);
  return parts.join(', ');
});

// Method to get average rating
airlineSchema.methods.updateRating = function (newRating) {
  const total = this.rating * this.totalReviews + newRating;
  this.totalReviews += 1;
  this.rating = total / this.totalReviews;
  return this.save();
};

const Airline = mongoose.model('Airline', airlineSchema);

module.exports = Airline;
