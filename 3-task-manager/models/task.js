const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  name: {
    // all the properties of the name field that are required
    type: String, // name is a string
    required: [true, 'must provide name'], // name is required
    trim: true, // trim removes whitespace from both ends of the name
    maxlength: [20, 'name can not be more than 20 characters'], // name can not be more than 20 characters
  },
  // completed is a boolean field that indicates whether the task is completed or not
  // default is false, meaning the task is not completed by default
  completed: {
    type: Boolean, // completed is a boolean
    // if the user does not provide a value for completed, it will be set to false by default
    default: false, // completed is false by default
  },
});

// Task is a model that represents a collection of documents in the database
// TaskSchema is the schema that defines the structure of the documents in the collection
module.exports = mongoose.model('Task', TaskSchema);
