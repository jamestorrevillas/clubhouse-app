const express = require('express');
const router = express.Router();
const { MessageQueries } = require('../db/queries');

router.get('/', async (req, res) => {
  try {
    const allMessages = await MessageQueries.getAll();
    res.render('index', { 
      pageTitle: 'Home',
      messages: allMessages 
    });
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.render('error', { 
      pageTitle: 'Error',
      errorMessage: 'Could not load messages. Please try again later.' 
    });
  }
});

module.exports = router;
