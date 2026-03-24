/**
 * Validation Middleware
 * Input validation using express-validator
 */

const { body, param, query, validationResult } = require('express-validator');

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

// Auth validations
const registerValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain uppercase, lowercase, and number'),
  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be 2-100 characters'),
  handleValidationErrors,
];

const loginValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  handleValidationErrors,
];

// User validations
const updateUserValidation = [
  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }),
  body('phoneNumber')
    .optional()
    .trim()
    .isMobilePhone(),
  body('preferredLanguage')
    .optional()
    .isLength({ min: 2, max: 10 }),
  handleValidationErrors,
];

// Bookmark validations
const createBookmarkValidation = [
  body('verseKey')
    .matches(/^\d+:\d+$/)
    .withMessage('Verse key must be in format surah:ayah'),
  body('note')
    .optional()
    .trim()
    .isLength({ max: 5000 }),
  body('folderId')
    .optional()
    .isUUID(),
  handleValidationErrors,
];

// Memorization validations
const updateMemorizationValidation = [
  body('level')
    .isIn(['notStarted', 'learning', 'reviewing', 'memorized', 'mastered'])
    .withMessage('Invalid memorization level'),
  body('difficultyRating')
    .optional()
    .isFloat({ min: 1, max: 5 }),
  handleValidationErrors,
];

// Goal validations
const createGoalValidation = [
  body('type')
    .isIn(['verses', 'pages', 'minutes', 'juz', 'surah'])
    .withMessage('Invalid goal type'),
  body('target')
    .isInt({ min: 1, max: 1000 })
    .withMessage('Target must be between 1 and 1000'),
  body('title')
    .optional()
    .trim()
    .isLength({ max: 100 }),
  handleValidationErrors,
];

// Search validations
const searchValidation = [
  query('q')
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('Search query must be 2-200 characters'),
  query('type')
    .optional()
    .isIn(['all', 'text', 'theme', 'translation']),
  query('page')
    .optional()
    .isInt({ min: 1 }),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }),
  handleValidationErrors,
];

// Payment validations
const createPaymentValidation = [
  body('plan')
    .isIn(['monthly', 'yearly', 'lifetime'])
    .withMessage('Invalid subscription plan'),
  body('paymentMethodId')
    .notEmpty()
    .withMessage('Payment method ID is required'),
  handleValidationErrors,
];

// Admin validations
const createUserValidation = [
  body('email')
    .isEmail()
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 }),
  body('role')
    .optional()
    .isIn(['user', 'premium', 'admin']),
  handleValidationErrors,
];

const updateAdConfigValidation = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 }),
  body('adUnitId')
    .trim()
    .notEmpty(),
  body('adType')
    .isIn(['banner', 'interstitial', 'rewarded', 'native']),
  body('platform')
    .isIn(['android', 'ios', 'both']),
  handleValidationErrors,
];

module.exports = {
  handleValidationErrors,
  registerValidation,
  loginValidation,
  updateUserValidation,
  createBookmarkValidation,
  updateMemorizationValidation,
  createGoalValidation,
  searchValidation,
  createPaymentValidation,
  createUserValidation,
  updateAdConfigValidation,
};
