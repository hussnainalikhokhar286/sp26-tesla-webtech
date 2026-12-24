require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');

const productRoutes = require('./routes/products');
const adminRoutes = require('./routes/admin');
const requireAdmin = require('./middleware/requireAdmin');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/public', express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'exam-development-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true }
}));
app.use(flash());
app.use((req, res, next) => {
  res.locals.isAdmin = req.session.isAdmin === true;
  res.locals.successMessages = req.flash('success');
  next();
});

app.use('/', productRoutes);
app.use('/admin', (req, res, next) => {
  if (req.path === '/login') return next();
  return requireAdmin(req, res, next);
}, adminRoutes);

app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found', message: 'Page not found' });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).render('500', { title: 'Server error' });
});

if (!MONGO_URI) {
  console.error('Missing MONGO_URI in .env');
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch(error => {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  });
