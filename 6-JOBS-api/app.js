require('dotenv').config();
const express = require('express');
const app = express();
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const connectDB = require('./connections/db');
const authRoute = require('./routes/auth');
const dashboardRoute = require('./routes/auth');
const jobsRoute = require('./routes/jobs');
const authenticationMiddleware = require('./middleware/auth');

// Security middleware
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const { expressCspHeader, INLINE, NONE, SELF } = require('express-csp-header');

app.set('trust proxy', 1); // Trust first proxy, useful if you're behind a reverse proxy like Nginx

// Limit the number of requests from a single IP address
// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false, // Disable deprecated headers
});

// Middleware
app.use(express.json()); // Parse JSON bodies to JSON objects
app.use(limiter); // Apply rate limiting middleware
app.use(helmet()); // Set security HTTP headers
app.use(cors()); // Enable CORS
app.use(mongoSanitize()); // Sanitize data to prevent NoSQL injection attacks
app.use(hpp()); // Prevent HTTP Parameter Pollution
// Content Security Policy (CSP) - Critical for XSS
app.use(
  expressCspHeader({
    directives: {
      defaultSrc: [SELF],
      scriptSrc: [SELF, INLINE], // Allow only self and inline scripts
      styleSrc: [SELF, INLINE],
      imgSrc: [SELF, 'data:'],
      fontSrc: [SELF],
      objectSrc: [NONE], // Block plugins like Flash
      upgradeInsecureRequests: true, // Force HTTPS
    },
  })
);

app.disable('x-powered-by'); // Disable the 'X-Powered-By' header for security reasons

// connect to MongoDB
connectDB(process.env.MONGO_URI);

// Routes
app.use('/api/v1/auth', authRoute);
app.use('/api/v1/jobs', authenticationMiddleware, jobsRoute);
app.use('/api/v1/auth', dashboardRoute);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Start the server
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
