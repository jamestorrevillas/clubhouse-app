const authMiddleware = {
  requireLogin(req, res, next) {
    if (req.isAuthenticated()) {
      return next();
    }
    res.redirect('/login');
  },

  requireMembership(req, res, next) {
    if (req.isAuthenticated() && req.user.is_member) {
      return next();
    }
    res.redirect('/join-club');
  },

  requireAdmin(req, res, next) {
    if (req.isAuthenticated() && req.user.is_admin) {
      return next();
    }
    res.status(403).render('error', { 
      pageTitle: 'Forbidden',
      errorMessage: 'Admin privileges required for this action.' 
    });
  }
};

module.exports = authMiddleware;