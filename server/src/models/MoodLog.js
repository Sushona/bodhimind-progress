const mongoose = require('mongoose');

const MoodLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  mood: {
    type: String,
    required: [true, 'Mood is required'],
    enum: ['very_good', 'good', 'okay', 'stressed', 'anxious', 'sad']
  },
  energy: {
    type: String,
    enum: ['high', 'medium', 'low']
  },
  stress: {
    type: String,
    enum: ['low', 'medium', 'high']
  },
  context: {
    type: String,
    maxlength: 500
  },
  source: {
    type: String,
    enum: ['check_in', 'session', 'journal'],
    default: 'check_in'
  }
}, {
  timestamps: true
});

MoodLogSchema.index({ userId: 1, createdAt: -1 });

MoodLogSchema.statics.getTrend = async function(userId, days = 30) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);

  return this.aggregate([
    { $match: { userId, createdAt: { $gte: cutoff } } },
    { $group: {
      _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
      mood: { $last: '$mood' }
    }},
    { $sort: { '_id': 1 } }
  ]);
};

module.exports = mongoose.model('MoodLog', MoodLogSchema);