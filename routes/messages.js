const express = require('express');
const router = express.Router();
const { validationResult } = require('express-validator');
const { MessageQueries } = require('../db/queries');
const { requireLogin, requireAdmin } = require('../middleware/auth');
const { newMessageRules } = require('../validators/formValidators');

router.get('/new', requireLogin, (req, res) => {
  res.render('new-message', { 
    pageTitle: 'Create Message',
    validationErrors: [],
    inputData: {}
  });
});

router.post('/new', requireLogin, newMessageRules, async (req, res) => {
  const validationErrors = validationResult(req);
  
  if (!validationErrors.isEmpty()) {
    return res.render('new-message', {
      pageTitle: 'Create Message',
      validationErrors: validationErrors.array(),
      inputData: req.body
    });
  }

  try {
    const { title, text } = req.body;
    await MessageQueries.insert(title, text, req.user.id);
    res.redirect('/');
  } catch (err) {
    console.error('Message creation error:', err);
    res.render('new-message', {
      pageTitle: 'Create Message',
      validationErrors: [{ msg: 'Could not save your message. Please try again.' }],
      inputData: req.body
    });
  }
});

router.post('/:id/delete', requireAdmin, async (req, res) => {
  try {
    const messageId = parseInt(req.params.id, 10);
    await MessageQueries.removeById(messageId);
    res.redirect('/');
  } catch (err) {
    console.error('Message deletion error:', err);
    res.redirect('/');
  }
});

module.exports = router;
