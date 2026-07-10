const { body, validationResult } = require('express-validator');

// Validation rules for creating a book (all fields required)
const bookValidationRules = () => [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isString().withMessage('Title must be a string'),

  body('author')
    .trim()
    .notEmpty().withMessage('Author is required')
    .isString().withMessage('Author must be a string'),

  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),

  body('isbn')
    .trim()
    .notEmpty().withMessage('ISBN is required')
    .isString().withMessage('ISBN must be a string'),

  body('publishedDate')
    .notEmpty().withMessage('Published date is required')
    .isISO8601().withMessage('Published date must be a valid date (YYYY-MM-DD)'),
];

// Validation rules for updating a book (all fields optional)
const updateValidationRules = () => [
  body('title')
    .optional()
    .trim()
    .isString().withMessage('Title must be a string'),

  body('author')
    .optional()
    .trim()
    .isString().withMessage('Author must be a string'),

  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),

  body('isbn')
    .optional()
    .trim()
    .isString().withMessage('ISBN must be a string'),

  body('publishedDate')
    .optional()
    .isISO8601().withMessage('Published date must be a valid date (YYYY-MM-DD)'),
];

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  return res.status(400).json({
    success: false,
    errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
  });
};

module.exports = { bookValidationRules, updateValidationRules, validate };