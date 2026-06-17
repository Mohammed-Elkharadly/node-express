class CustomError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    // Capture the stack trace => it helps to identify where the error occurred
    // Error.captureStackTrace(this => the current instance of the error, this.constructor =>
    // the constructor function of the error);
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = CustomError;
// This class extends the built-in Error class
// in JavaScript. It allows you to create custom
// error messages that can be used in your
// application. The constructor takes a message
// parameter and passes it to the parent class
// (Error) using super(). This way, you can create
// instances of CustomError with a specific message
// that can be used for error handling in your application.
