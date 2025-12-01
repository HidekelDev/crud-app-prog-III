const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();
const productsRouter = require('./routes/products');
const jiraRouter = require('./routes/jira');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Routes
app.use('/api/products', productsRouter);
app.use('/api/jira', jiraRouter);

// HTML routes for UI
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/products', (req, res) => {
  res.render('products');
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404');
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`CRUD App running on http://localhost:${PORT}`);
});

module.exports = app;
