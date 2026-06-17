// any errors that occur in the app will be handled here
// This middleware will catch any errors that occur in the app
// and send by express-async-handler

const errorHandlerMiddleware = (err, req, res, next) => {
  // Log the error to the console for debugging
  console.log(err);
  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Something went wrong',
  });
};

module.exports = errorHandlerMiddleware;
