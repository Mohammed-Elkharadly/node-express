// Initiate logger middleware
const logger = (req, res, next) => {
  console.log(req.query); // {} an empty object
  const method = req.method; // GET
  const url = req.url; // / the url in the browser
  const time = new Date().getFullYear(); // 2025
  console.log(method, url, time); // GET / 2025 or GET /about 2025
  next();
  // res.send('Hello from middleware');
};

module.exports = logger;
// The logger function is a middleware function that logs the request
//  method, URL, and the current year to the console.
//  The next() function is called to pass control to
//  the next middleware function in the stack.
//  This middleware function is then exported to be
//  used in the main app.js file.