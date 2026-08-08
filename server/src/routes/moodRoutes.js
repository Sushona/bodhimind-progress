/**
 * Mood Routes
 * @module routes/moodRoutes
 */

const express = require('express');
const router = express.Router();
const moodController = require('../controllers/moodController');
const { protect } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

router.post('/', moodController.logMood);
router.get('/', moodController.getMoodHistory);
router.get('/trend', moodController.getMoodTrend);

module.exports = router;