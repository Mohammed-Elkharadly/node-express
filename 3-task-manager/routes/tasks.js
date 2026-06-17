const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  updateAllTask,
  deleteTask,
} = require('../controllers/tasksFunction');

router.route('/').get(getAllTasks).post(createTask);
router.route('/:id').get(getTask).patch(updateTask).put(updateAllTask).delete(deleteTask);

module.exports = router;
