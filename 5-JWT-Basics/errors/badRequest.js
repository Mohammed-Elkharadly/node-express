const CustomError = require('./customError');
const { StatusCodes } = require('http-status-codes');

class BadRequest extends CustomError {
  constructor(message) {
    super(message);
    this.statusCode = StatusCodes.BAD_REQUEST;
  }
}
module.exports = BadRequest;
// This code defines a BadRequest
// class that extends the CustomError class.