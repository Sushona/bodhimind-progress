const express = require('express');
const router = express.Router();
const centerController = require('../controllers/centerController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/', centerController.getAllCenters);
router.get('/nearby', centerController.getNearbyCenters);
router.get('/:id', centerController.getCenterById);

// (admin only)
router.post('/', protect, centerController.createCenter);
router.put('/:id', protect, centerController.updateCenter);
router.delete('/:id', protect, centerController.deleteCenter);

module.exports = router;