const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  type: {
    type: String,
    required: true,
    enum: ['yoga', 'meditation', 'breathing', 'sound'],
    index: true
  },
  duration: {
    type: Number,
    required: true,
    min: 1,
    max: 120
  },
  mood: {
    before: {
      type: String,
      enum: ['very_good', 'good', 'okay', 'stressed', 'anxious', 'sad']
    },
    after: {
      type: String,
      enum: ['very_good', 'good', 'okay', 'stressed', 'anxious', 'sad']
    }
  },
  details: {
    
    poses: [{
      name: String,
      accuracyScore: { type: Number, min: 0, max: 100 },
      completed: { type: Boolean, default: false }
    }],
    totalAccuracy: { type: Number, min: 0, max: 100 },
    
    
    practiceType: {
      type: String,
      enum: ['breath_focused', 'loving_kindness', 'body_scan', 'guided_visualization', 'sound_therapy']
    },
    
    
    technique: {
      type: String,
      enum: ['box_breathing', 'diaphragmatic', 'alternate_nostril', 'ujjayi']
    },
    rounds: { type: Number, min: 1, max: 100 },
    
    // Sound therapy specific
    soundType: {
      type: String,
      enum: ['nature', 'singing_bowls', 'tibetan_bells', 'rain', 'ocean', 'forest']
    }
  },
  completed: {
    type: Boolean,
    default: false,
    index: true
  },
  completedAt: {
    type: Date,
    default: null
  },
  notes: {
    type: String,
    maxlength: 500
  }
}, {
  timestamps: true
});


SessionSchema.index({ userId: 1, createdAt: -1 });
SessionSchema.index({ userId: 1, type: 1, completed: 1 });


SessionSchema.statics.getUserStats = async function(userId) {
  const [sessions, total, totalMinutes] = await Promise.all([
    this.aggregate([
      { $match: { userId, completed: true } },
      { $group: {
        _id: '$type',
        count: { $sum: 1 },
        totalMinutes: { $sum: '$duration' }
      }}
    ]),
    this.countDocuments({ userId, completed: true }),
    this.aggregate([
      { $match: { userId, completed: true } },
      { $group: { _id: null, total: { $sum: '$duration' } } }
    ])
  ]);

  return {
    byType: sessions,
    total,
    totalMinutes: totalMinutes.length > 0 ? totalMinutes[0].total : 0
  };
};

module.exports = mongoose.model('Session', SessionSchema);