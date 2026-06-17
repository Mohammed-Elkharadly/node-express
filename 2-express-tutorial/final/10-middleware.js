const express = require('express');
const app = express();
// Import the morgan middleware function
// what morgan does? it logs the details of incoming
// requests to the console or a file, depending on how it's configured.
const morgan = require('morgan'); 
const PORT = 5000;
const logger = require('./logger');
// Import the logger middleware function
const authorize = require('./authorized');
// Import the authorize middleware function

// req => Middleware => res

// 1. use vs route methods
// 2. options - our own logger, third party, express middleware function

// app.use - Mounts the specified middleware function or functions at the specified path.
// app.use([logger, authorize]); // this will run for all the routes
// app.use(express.static('./public'));
app.use(morgan('tiny'));

app.get('/', (req, res) => {
  res.send('<h1>Home</h1>');
});
// output GET / 2025

app.get('/about', (req, res) => {
  res.send('<h1>About</h1>');
});
// output GET /about 2025
app.get('/api/products', (req, res) => {
  res.send('<h1>products</h1>');
});
// output GET /api/products 2025

app.get('/api/items', (req, res) => {
  console.log(req.user);
  res.send('<h1>items</h1>');
});
// output GET /api/items 2025

app.all('*', (req, res) => {
  res.status(404).send('Resource not found');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
