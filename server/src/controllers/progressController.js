const User = require('../models/User');
const Session = require('../models/Session');
const MoodLog = require('../models/MoodLog');

exports.getStreak = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      data: {
        currentStreak: user.stats.currentStreak,
        longestStreak: user.stats.longestStreak,
        lastPracticeDate: user.stats.lastPracticeDate
      }
    });
  } catch (error) {
    console.error('Get streak error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching streak data',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getStats = async (req, res) => {
  try {
    const [user, sessions] = await Promise.all([
      User.findById(req.user.id),
      Session.getUserStats(req.user.id)
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalSessions: user.stats.totalSessions,
        totalMinutes: user.stats.totalMinutes,
        currentStreak: user.stats.currentStreak,
        longestStreak: user.stats.longestStreak,
        byType: sessions.byType
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching progress stats',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getAchievements = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      data: user.achievements
    });
  } catch (error) {
    console.error('Get achievements error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching achievements',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


exports.getMoodTrend = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const trend = await MoodLog.getTrend(req.user.id, days);

    res.status(200).json({
      success: true,
      data: trend
    });
  } catch (error) {
    console.error('Get mood trend error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching mood trend',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};