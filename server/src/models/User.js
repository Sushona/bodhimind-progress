const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  preferences: {
    defaultPractice: {
      type: String,
      enum: ['yoga', 'meditation', 'breathing', 'sound'],
      default: 'meditation'
    },
    defaultDuration: {
      type: Number,
      default: 10,
      min: 1,
      max: 60
    },
    reminders: {
      type: Boolean,
      default: true
    },
    reminderTime: {
      type: String,
      default: '08:00'
    }
  },
  stats: {
    totalSessions: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    totalMinutes: { type: Number, default: 0 },
    lastPracticeDate: { type: Date, default: null }
  },
  achievements: [{
    type: {
      type: String,
      enum: ['first_session', 'streak_7', 'streak_30', 'streak_100']
    },
    unlockedAt: { type: Date, default: Date.now }
  }],
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before save
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_ROUNDS) || 10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Update streak method
UserSchema.methods.updateStreak = async function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastPractice = this.stats.lastPracticeDate;
  
  if (!lastPractice) {
    this.stats.currentStreak = 1;
  } else {
    const lastDay = new Date(lastPractice);
    lastDay.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today - lastDay) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return;
    if (diffDays === 1) {
      this.stats.currentStreak += 1;
    } else {
      this.stats.currentStreak = 1;
    }
  }
  
  if (this.stats.currentStreak > this.stats.longestStreak) {
    this.stats.longestStreak = this.stats.currentStreak;
  }
  
  this.stats.lastPracticeDate = today;
  await this.save();
};

// Remove password from JSON output
UserSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  }
});

module.exports = mongoose.model('User', UserSchema);