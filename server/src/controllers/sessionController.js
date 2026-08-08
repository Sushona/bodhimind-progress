const Session = require('../models/Session');
const User = require('../models/User');
const MoodLog = require('../models/MoodLog');

exports.createSession = async (req, res) => {
  try {
    const sessionData = {
      userId: req.user.id,
      ...req.body
    };

    const session = await Session.create(sessionData);

    // Update user stats
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 
        'stats.totalSessions': 1,
        'stats.totalMinutes': session.duration 
      }
    });

    // Update streak
    const user = await User.findById(req.user.id);
    await user.updateStreak();

    // Log mood if provided
    if (session.mood && session.mood.after) {
      await MoodLog.create({
        userId: req.user.id,
        mood: session.mood.after,
        source: 'session',
        context: `After ${session.type} practice`
      });
    }

    res.status(201).json({
      success: true,
      message: 'Session recorded successfully',
      data: session
    });
  } catch (error) {
    console.error('Create session error:', error);
    res.status(500).json({
      success: false,
      message: 'Error recording session',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getSessions = async (req, res) => {
  try {
    const { limit = 20, page = 1, type } = req.query;

    const filter = { userId: req.user.id };
    if (type) filter.type = type;

    const [sessions, total] = await Promise.all([
      Session.find(filter)
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip((parseInt(page) - 1) * parseInt(limit)),
      Session.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: {
        sessions,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sessions',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getStats = async (req, res) => {
  try {
    const [stats, user] = await Promise.all([
      Session.getUserStats(req.user.id),
      User.findById(req.user.id)
    ]);

    res.status(200).json({
      success: true,
      data: {
        ...stats,
        streak: user.stats.currentStreak,
        longestStreak: user.stats.longestStreak
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching stats',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getSessionById = async (req, res) => {
  try {
    const session = await Session.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    res.status(200).json({
      success: true,
      data: session
    });
  } catch (error) {
    console.error('Get session error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching session',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.completeSession = async (req, res) => {
  try {
    const session = await Session.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    if (session.completed) {
      return res.status(400).json({
        success: false,
        message: 'Session already completed'
      });
    }

    session.completed = true;
    session.completedAt = new Date();
    await session.save();

    // Update streak
    const user = await User.findById(req.user.id);
    await user.updateStreak();

    res.status(200).json({
      success: true,
      message: 'Session completed successfully',
      data: session
    });
  } catch (error) {
    console.error('Complete session error:', error);
    res.status(500).json({
      success: false,
      message: 'Error completing session',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};