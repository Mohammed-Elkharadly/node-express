const mongoose = require('mongoose');

const connectDB = async (url) => {
  try {
    await mongoose.connect(url);
    console.log('Connected to the database');
  } catch (error) {
    console.log(error);
    throw new Error('Could not connect to the database');
  }
};

module.exports = connectDB;
