// app.js
// Main server application for Sweet Shop
// Sets up Express.js web server, handles API routes, session management, and database access

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const db = require('./db/index');
const calculator = require('./modules/calculator');

const app = express();
const PORT = 3000;

// ----- MIDDLEWARE CONFIGURATION -----
/*
  Static files: serve from public/ (html, css, js, images)
  Parses JSON and urlencoded form bodies.
  Session: manages user sessions with cookies.
*/
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(session({ secret: 'sweetsecret', resave: false, saveUninitialized: false }));

// ----- PUBLIC API ROUTES -----

/*
  GET /api/products
  Returns all shop products as array.
*/
app.get('/api/products', async (req, res) => {
  try {
    const [products] = await db.query('SELECT * FROM products');
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Database error: ' + err });
  }
});

/*
  POST /api/newsletter
  (Stub endpoint for newsletter subscription)
*/
app.post('/api/newsletter', (req, res) => {
  res.json({ success: true });
});

/*
  POST /api/login
  Validates provided credentials and starts session.
  As per project requirements, only user@123.com/pass is accepted.
*/
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'user@123.com' && password === 'pass') {
    req.session.user = email;
    res.json({ success: true });
  } else {
    res.json({ success: false, error: 'Invalid credentials' });
  }
});

/*
  POST /api/logout
  Logs out (Ends session).
*/
app.post('/api/logout', (req, res) => {
  req.session.destroy(() => res.json({ success: true }));
});

/*
  POST /api/order
  Stores cart in session, only for authenticated users.
  Expects: { items: [...] }
*/
app.post('/api/order', (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'Unauthorized' });
  const cart = req.body.items || [];
  req.session.cart = cart;
  res.json({ success: true });
});

/*
  GET /api/order
  Returns most recent order from session with total cost.
  Uses calculator module to sum prices.
*/
app.get('/api/order', (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'Unauthorized' });
  const items = req.session.cart || [];
  const total = calculator.total(items);
  res.json({ items, total });
});

/*
  CATCH-ALL ROUTE
  For any unknown/non-API route, return error page.
*/
app.get('*', (req, res) =>
  res.sendFile(path.join(__dirname, 'public', 'error.html'))
);

// Starts server up
app.listen(PORT, () => console.log(`Sweet Shop running on http://localhost:${PORT}`));