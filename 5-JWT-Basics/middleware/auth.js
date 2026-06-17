const { Unauthenticated } = require('../errors');
// const { StatusCodes } = require('http-status-codes');
const jwt = require('jsonwebtoken');

const authenticationMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Unauthenticated('Authentication invalid');
  }

  const token = authHeader.split(' ')[1];

  try {
    // verify( token => payload like id, username, email, etc. , secret => process.env.JWT_SECRET, options => { algorithms: ['HS256'] })
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { id, username } = decoded;
    req.user = { id, username }; // Attach user info to request object
    next(); // Call the next middleware or route handler
  } catch (error) {
    throw new Unauthenticated('Your are not authorized to access this route');
  }
};

module.exports = authenticationMiddleware;
