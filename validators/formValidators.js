const { body } = require('express-validator');
const { UserQueries } = require('../db/queries');

const registrationRules = [
  body('first_name')
    .trim()
    .notEmpty().withMessage('Please enter your first name')
    .isLength({ min: 1, max: 100 }).withMessage('First name must be between 1-100 characters')
    .escape(),
    
  body('last_name')
    .trim()
    .notEmpty().withMessage('Please enter your last name')
    .isLength({ min: 1, max: 100 }).withMessage('Last name must be between 1-100 characters')
    .escape(),
    
  body('email')
    .trim()
    .notEmpty().withMessage('Email address is required')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail()
    .custom(async (emailValue) => {
      const existingUser = await UserQueries.getByEmail(emailValue);
      if (existingUser) {
        throw new Error('This email is already registered');
      }
      return true;
    }),
    
  body('password')
    .isLength({ min: 6 }).withMessage('Password must contain at least 6 characters'),
    
  body('confirm_password')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Password confirmation does not match');
      }
      return true;
    })
];

const newMessageRules = [
  body('title')
    .trim()
    .notEmpty().withMessage('Message title is required')
    .isLength({ min: 1, max: 255 }).withMessage('Title must be under 255 characters')
    .escape(),
    
  body('text')
    .trim()
    .notEmpty().withMessage('Message content is required')
    .escape()
];

module.exports = { registrationRules, newMessageRules };
