const CustomError = require('./customError');
const { StatusCodes } = require('http-status-codes');

class Unauthenticated extends CustomError {
  constructor(message) {
    super(message);
    this.statusCode = StatusCodes.UNAUTHORIZED;
  }
}
module.exports = Unauthenticated;
// This class represents an error that occurs when a user is not authenticated.
// It extends the CustomError class and sets the status code to 401 (UNAUTHORIZED).
