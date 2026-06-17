const expreess = require('express');
const router = expreess.Router();
const asyncHandler = require('express-async-handler');

const {
  createJob,
  getAllJobs,
  getJob,
  updateJob,
  deleteJob,
} = require('../controllers/jobs');

router.route('/').post(asyncHandler(createJob)).get(asyncHandler(getAllJobs));
router
  .route('/:id')
  .get(asyncHandler(getJob))
  .patch(asyncHandler(updateJob))
  .delete(asyncHandler(deleteJob));

module.exports = router;
