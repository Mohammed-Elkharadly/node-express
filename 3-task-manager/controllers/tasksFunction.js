const Task = require('../models/task');

const getAllTasks = async (req, res) => {
  try {
    // find all tasks in the database
    const tasks = await Task.find({});
    res.status(200).json({ tasks });
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

const createTask = async (req, res) => {
  try {
    // create a new task in the database
    const task = await Task.create(req.body);
    res.status(201).json({ task });
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

const getTask = async (req, res) => {
  try {
    // req.params.id is the id of the task we want to get
    const { id: taskID } = req.params;
    const task = await Task.findOne({ _id: taskID });
    if (!task) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (error) {
    return res.status(500).json({ msg: error });
  }
};

// PATCH: Updates only specific parts of the resource.
//  You only send the fields you want to change.
const updateTask = async (req, res) => {
  try {
    // distructuring the id and the name from req.params
    const { id: taskID } = req.params;
    const { name } = req.body;
    const task = await Task.findByIdAndUpdate(
      { _id: taskID },
      { name },
      {
        new: true, // return the updated task
        runValidators: true, // run the validators
      }
    );
    if (!task) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (error) {
    return res.status(500).json({ msg: error });
  }
};

// PUT: Updates the entire resource (all fields).
//  You need to send all data, even unchanged fields.
const updateAllTask = async (req, res) => {
  try {
    // distructuring the id, completed and the name from req.params and req.body
    const { id: taskID } = req.params;
    const { name, completed } = req.body;
    const task = await Task.findByIdAndUpdate(
      { _id: taskID },
      { name, completed },
      {
        new: true, // return the updated task
        runValidators: true, // run the validators
      }
    );
    if (!task) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (error) {
    return res.status(500).json({ msg: error });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;
    const task = await Task.findOneAndDelete({ _id: taskID });
    if (!task) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (error) {
    return res.status(500).json({ msg: error });
  }
};

module.exports = {
  getAllTasks,
  createTask,
  getTask,
  createTask,
  updateTask,
  updateAllTask,
  deleteTask,
};
