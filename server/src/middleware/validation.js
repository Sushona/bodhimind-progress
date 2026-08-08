/**
 * Validation Middleware
 * @module middleware/validation
 */

const { validationResult } = require('express-validator');

/**
 * Check validation results
 */
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }
  next();
};

/**
 * Common validation constants
 */
exports.rules = {
  practiceTypes: ['yoga', 'meditation', 'breathing', 'sound'],
  moods: ['very_good', 'good', 'okay', 'stressed', 'anxious', 'sad'],
  centerTypes: ['meditation', 'yoga', 'mental_health', 'retreat'],
  pricingTypes: ['free', 'donation', 'affordable', 'premium']
};