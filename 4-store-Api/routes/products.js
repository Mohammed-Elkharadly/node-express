const express = require('express');
const router = express.Router();
// asyncHandler is a middleware that handles async errors in Express
// It allows us to write async code without having to use try-catch blocks
// It automatically catches any errors and passes them to the error handling middleware
// It is useful for handling errors in async functions in Express routes
// It is a common pattern in Express applications to use asyncHandler for better error handling
const asyncHandler = require('express-async-handler');

const {
  getAllProducts,
  getAllProductsStatic,
} = require('../controllers/products');

router.route('/').get(asyncHandler(getAllProducts));
router.route('/static').get(asyncHandler(getAllProductsStatic));

module.exports = router;
