const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: false 
  },
  flightId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Flight',
    required: false 
  },
  user: { 
    type: String, 
    required: [true, 'User name is required'] 
  },
  flight: { 
    type: String, 
    required: [true, 'Flight number is required'] 
  },
  date: { 
    type: String, 
    required: [true, 'Date is required'] 
  },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'cancelled', 'completed'], 
    default: 'pending' 
  },
  amount: { 
    type: Number, 
    required: [true, 'Amount is required'],
    min: [0, 'Amount cannot be negative']
  },
  passengers: { 
    type: Number, 
    default: 1,
    min: [1, 'At least 1 passenger required']
  },
  bookingReference: { 
    type: String, 
    unique: true, 
    sparse: true,
    index: { unique: true, sparse: true }
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Generate booking reference before saving
bookingSchema.pre('save', function(next) {
  if (!this.bookingReference) {
    const prefix = 'BK';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.bookingReference = `${prefix}${timestamp}${random}`;
  }
  next();
});

// Virtual for booking reference display
bookingSchema.virtual('reference').get(function() {
  return this.bookingReference;
});

module.exports = mongoose.model('Booking', bookingSchema);