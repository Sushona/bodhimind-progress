const mongoose = require('mongoose');

const JournalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Session',
    default: null
  },
  content: {
    type: String,
    required: [true, 'Journal content is required'],
    maxlength: 5000
  },
  mood: {
    type: String,
    enum: ['very_good', 'good', 'okay', 'stressed', 'anxious', 'sad']
  },
  tags: [{
    type: String,
    enum: ['grateful', 'reflection', 'insight', 'struggle', 'breakthrough']
  }],
  isPublic: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

JournalSchema.index({ userId: 1, createdAt: -1 });
JournalSchema.index({ tags: 1 });

module.exports = mongoose.model('Journal', JournalSchema);