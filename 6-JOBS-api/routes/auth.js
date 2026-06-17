const expreess = require('express');
const router = expreess.Router();
const asyncHandler = require('express-async-handler');
const { register, login, getAllUsers } = require('../controllers/auth');

router.route('/register').post(asyncHandler(register));
router.route('/login').post(asyncHandler(login));
router.route('/dashboard').get(asyncHandler(getAllUsers));

module.exports = router;
