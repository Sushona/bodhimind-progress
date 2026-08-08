/**
 * Journal Routes
 * @module routes/journalRoutes
 */

const express = require('express');
const router = express.Router();
const journalController = require('../controllers/journalController');
const { protect } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

router.post('/', journalController.createEntry);
router.get('/', journalController.getEntries);
router.get('/:id', journalController.getEntryById);
router.put('/:id', journalController.updateEntry);
router.delete('/:id', journalController.deleteEntry);

module.exports = router;