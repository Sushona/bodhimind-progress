const MoodLog = require('../models/MoodLog');

exports.logMood = async (req, res) => {
  try {
    const mood = await MoodLog.create({
      userId: req.user.id,
      ...req.body
    });

    res.status(201).json({
      success: true,
      message: 'Mood logged successfully',
      data: mood
    });
  } catch (error) {
    console.error('Log mood error:', error);
    res.status(500).json({
      success: false,
      message: 'Error logging mood',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getMoodHistory = async (req, res) => {
  try {
    const { limit = 30 } = req.query;

    const moods = await MoodLog.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      data: moods
    });
  } catch (error) {
    console.error('Get mood history error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching mood history',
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