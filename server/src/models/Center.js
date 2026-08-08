const mongoose = require('mongoose');

const CenterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Center name is required'],
    trim: true,
    index: true
  },
  nameNepali: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Center type is required'],
    enum: ['meditation', 'yoga', 'mental_health', 'retreat'],
    index: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true,
      index: '2dsphere'
    }
  },
  address: {
    type: String,
    required: [true, 'Address is required']
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    index: true
  },
  district: String,
  province: String,
  phone: {
    type: String,
    required: [true, 'Phone number is required']
  },
  email: String,
  website: String,
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  services: [{
    type: String,
    enum: ['meditation', 'yoga', 'counseling', 'therapy', 'retreat', 'workshop', 'sound_therapy']
  }],
  pricing: {
    type: String,
    enum: ['free', 'donation', 'affordable', 'premium']
  },
  pricingDetails: String,
  hours: {
    monday: String,
    tuesday: String,
    wednesday: String,
    thursday: String,
    friday: String,
    saturday: String,
    sunday: String
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  images: [String],
  coverImage: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

CenterSchema.index({ name: 'text', description: 'text', address: 'text' });

CenterSchema.statics.findNearby = function(lat, lng, maxDistance = 5000, type = null) {
  const filter = {
    location: {
      $near: {
        $geometry: { type: 'Point', coordinates: [lng, lat] },
        $maxDistance: maxDistance
      }
    },
    isActive: true
  };

  if (type && type !== 'all') {
    filter.type = type;
  }

  return this.find(filter);
};

CenterSchema.statics.getByCity = function(city) {
  return this.find({ city: { $regex: city, $options: 'i' }, isActive: true });
};

module.exports = mongoose.model('Center', CenterSchema);