const mongoose = require('mongoose');

const connectDB = async (url) => {
  try {
    await mongoose.connect(url);
    console.log('MongoDB is connecting...');
  } catch (error) {
    console.log(err);
  } finally {
    console.log('MongoDB is connected');
  }
};

module.exports = connectDB;
