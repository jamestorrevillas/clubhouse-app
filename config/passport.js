const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const { UserQueries } = require('../db/queries');

const strategyOptions = {
  usernameField: 'email',
  passwordField: 'password'
};

const verifyCallback = async (email, password, done) => {
  try {
    const user = await UserQueries.getByEmail(email);
    
    if (!user) {
      return done(null, false, { message: 'No account found with that email.' });
    }
    
    const passwordMatch = await bcrypt.compare(password, user.password);
    
    if (!passwordMatch) {
      return done(null, false, { message: 'Password is incorrect.' });
    }
    
    return done(null, user);
  } catch (error) {
    return done(error);
  }
};

passport.use(new LocalStrategy(strategyOptions, verifyCallback));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (userId, done) => {
  try {
    const user = await UserQueries.getById(userId);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

module.exports = passport;