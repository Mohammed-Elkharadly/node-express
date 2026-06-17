require('dotenv').config();
const express = require('express');
const app = express();
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const mainRoute = require('./routes/auth');

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/v1', mainRoute);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Start the server
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
