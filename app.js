require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');
const pgSession = require('connect-pg-simple')(session);
const passport = require('./config/passport');
const dbPool = require('./db/pool');

const indexRoutes = require('./routes/index');
const authRoutes = require('./routes/auth');
const memberRoutes = require('./routes/members');
const messageRoutes = require('./routes/messages');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const sessionConfig = {
  store: new pgSession({
    pool: dbPool,
    tableName: 'session',
    createTableIfMissing: true
  }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { 
    maxAge: 1000 * 60 * 60 * 24 * 14,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production'
  }
};

app.use(session(sessionConfig));
app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  next();
});

app.use('/', indexRoutes);
app.use('/', authRoutes);
app.use('/', memberRoutes);
app.use('/messages', messageRoutes);

app.use((req, res) => {
  res.status(404).render('error', {
    pageTitle: 'Page Not Found',
    errorMessage: 'The page you requested does not exist.'
  });
});

app.use((err, req, res, next) => {
  console.error('Application error:', err.stack);
  res.status(500).render('error', {
    pageTitle: 'Server Error',
    errorMessage: 'An unexpected error occurred. Please try again later.'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Clubhouse app running at http://localhost:${PORT}`);
});
