const mongoose = require('mongoose');

const aircraftSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add aircraft name'],
    trim: true,
  },
  manufacturer: {
    type: String,
    required: [true, 'Please add manufacturer'],
    trim: true,
  },
  model: {
    type: String,
    required: [true, 'Please add model'],
    trim: true,
  },
  category: {
    type: String,
    enum: ['commercial', 'cargo', 'private_jet', 'regional_jet', 'military', 'helicopter'],
    required: [true, 'Please add category'],
  },
  images: [{
    type: String,
  }],
  specifications: {
    length: {
      value: Number,
      unit: { type: String, default: 'm' },
    },
    wingspan: {
      value: Number,
      unit: { type: String, default: 'm' },
    },
    height: {
      value: Number,
      unit: { type: String, default: 'm' },
    },
    maxSpeed: {
      value: Number,
      unit: { type: String, default: 'km/h' },
    },
    cruiseSpeed: {
      value: Number,
      unit: { type: String, default: 'km/h' },
    },
    range: {
      value: Number,
      unit: { type: String, default: 'km' },
    },
    maxAltitude: {
      value: Number,
      unit: { type: String, default: 'm' },
    },
  },
  seating: {
    capacity: {
      type: Number,
      required: true,
      min: 0,
    },
    configurations: {
      firstClass: { seats: Number, pitch: Number, width: Number },
      businessClass: { seats: Number, pitch: Number, width: Number },
      premiumEconomy: { seats: Number, pitch: Number, width: Number },
      economy: { seats: Number, pitch: Number, width: Number },
    },
  },
  cargoCapacity: {
    volume: {
      value: Number,
      unit: { type: String, default: 'm³' },
    },
    weight: {
      value: Number,
      unit: { type: String, default: 'kg' },
    },
  },
  engines: [{
    manufacturer: String,
    model: String,
    count: Number,
    thrust: { value: Number, unit: { type: String, default: 'kN' } },
  }],
  fuelCapacity: {
    value: Number,
    unit: { type: String, default: 'L' },
  },
  crew: {
    pilots: { type: Number, min: 0 },
    flightAttendants: { type: Number, min: 0 },
  },
  yearIntroduced: {
    type: Number,
    min: 1900,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  description: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true,
});

// Virtual for full name
aircraftSchema.virtual('fullName').get(function () {
  return `${this.manufacturer} ${this.model}`;
});

// Method to get seating capacity by class
aircraftSchema.methods.getSeatingCapacity = function (cabinClass) {
  const config = this.seating.configurations[cabinClass];
  return config ? config.seats : 0;
};

const Aircraft = mongoose.model('Aircraft', aircraftSchema);

module.exports = Aircraft;
