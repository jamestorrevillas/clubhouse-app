const express = require('express');
const router = express.Router();
const { UserQueries } = require('../db/queries');
const { requireLogin } = require('../middleware/auth');

router.get('/join-club', requireLogin, (req, res) => {
  res.render('join-club', { 
    pageTitle: 'Become a Member',
    errorMessage: null
  });
});

router.post('/join-club', requireLogin, async (req, res) => {
  const { passcode } = req.body;
  const correctPasscode = process.env.CLUB_PASSCODE;
  
  if (passcode === correctPasscode) {
    try {
      await UserQueries.setMemberStatus(req.user.id, true);
      res.redirect('/');
    } catch (err) {
      console.error('Membership update error:', err);
      res.render('join-club', {
        pageTitle: 'Become a Member',
        errorMessage: 'Something went wrong. Please try again.'
      });
    }
  } else {
    res.render('join-club', {
      pageTitle: 'Become a Member',
      errorMessage: 'That passcode is incorrect. Keep trying!'
    });
  }
});

router.get('/become-admin', requireLogin, (req, res) => {
  res.render('become-admin', { 
    pageTitle: 'Admin Access',
    errorMessage: null
  });
});

router.post('/become-admin', requireLogin, async (req, res) => {
  const { passcode } = req.body;
  const correctPasscode = process.env.ADMIN_PASSCODE;
  
  if (passcode === correctPasscode) {
    try {
      await UserQueries.setAdminStatus(req.user.id, true);
      res.redirect('/');
    } catch (err) {
      console.error('Admin update error:', err);
      res.render('become-admin', {
        pageTitle: 'Admin Access',
        errorMessage: 'Something went wrong. Please try again.'
      });
    }
  } else {
    res.render('become-admin', {
      pageTitle: 'Admin Access',
      errorMessage: 'Incorrect admin passcode.'
    });
  }
});

module.exports = router;
