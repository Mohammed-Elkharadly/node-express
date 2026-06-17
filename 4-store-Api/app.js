require('dotenv').config();

const express = require('express');
const app = express();

// Connect to the database
const connectDB = require('./connections/db');
connectDB(process.env.MONGO_URI);

// Middleware to parse JSON and URL-encoded data
app.use(express.json());

// Importing routes
const ProductsRouter = require('./routes/products');
app.use('/api/v1/products', ProductsRouter);

// Middleware to handle errors and not found routes
// This middleware will catch any errors that occur in the app
const errorHandlerMiddleware = require('./middleware/errorHandler');
const notFound = require('./middleware/not-found');
app.use(errorHandlerMiddleware);
app.use(notFound);

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
