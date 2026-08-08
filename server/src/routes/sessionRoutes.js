/**
 * Session Routes
 * @module routes/sessionRoutes
 */

const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');
const { protect } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

router.post('/', sessionController.createSession);
router.get('/', sessionController.getSessions);
router.get('/stats', sessionController.getStats);
router.get('/:id', sessionController.getSessionById);
router.put('/:id/complete', sessionController.completeSession);

module.exports = router;