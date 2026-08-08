/**
 * Progress Routes
 * @module routes/progressRoutes
 */

const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

router.get('/streak', progressController.getStreak);
router.get('/stats', progressController.getStats);
router.get('/achievements', progressController.getAchievements);
router.get('/mood-trend', progressController.getMoodTrend);

module.exports = router;