const expreess = require('express');
const router = expreess.Router();
const asyncHandler = require('express-async-handler');

const { login, Dashboard } = require('../controllers/auth');
const authenticationMiddleware = require('../middleware/auth');

router
  .route('/dashboard')
  .get(authenticationMiddleware, asyncHandler(Dashboard));
router.route('/login').post(asyncHandler(login));

module.exports = router;
