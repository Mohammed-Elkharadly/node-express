const User = require('../models/user');
const jwt = require('jsonwebtoken');
const { Unauthenticated } = require('../errors');

const authenticationMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new Unauthenticated('Authentication invalid!'));
  }
  const token = authHeader.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // attach the user to the request object
    req.user = { userId: payload.userId, name: payload.name };

    next();
  } catch (error) {
    return next(new Unauthenticated('Authentication invalid'));
  }
};

module.exports = authenticationMiddleware;
