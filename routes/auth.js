const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const passport = require('passport');
const { validationResult } = require('express-validator');
const { UserQueries } = require('../db/queries');
const { registrationRules } = require('../validators/formValidators');

router.get('/signup', (req, res) => {
  res.render('signup', { 
    pageTitle: 'Create Account',
    validationErrors: [],
    inputData: {}
  });
});

router.post('/signup', registrationRules, async (req, res) => {
  const validationErrors = validationResult(req);
  
  if (!validationErrors.isEmpty()) {
    return res.render('signup', {
      pageTitle: 'Create Account',
      validationErrors: validationErrors.array(),
      inputData: req.body
    });
  }

  try {
    const { first_name, last_name, email, password } = req.body;
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    await UserQueries.insert(first_name, last_name, email, hashedPassword);
    res.redirect('/login');
  } catch (err) {
    console.error('Registration error:', err);
    res.render('signup', {
      pageTitle: 'Create Account',
      validationErrors: [{ msg: 'Registration failed. Please try again.' }],
      inputData: req.body
    });
  }
});

router.get('/login', (req, res) => {
  const flashMessages = req.session.messages || [];
  req.session.messages = [];
  res.render('login', { 
    pageTitle: 'Sign In',
    validationErrors: flashMessages.map(m => ({ msg: m }))
  });
});

router.post('/login', passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/login',
  failureMessage: true
}));

router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect('/');
  });
});

module.exports = router;
