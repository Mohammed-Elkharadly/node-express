// const User = require('../models/user');
const { BadRequest } = require('../errors');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new BadRequest('please provide email and password');
  }
  // just for demo, normally we would check in db
  const id = new Date().getTime();

  // construct the token => const token = jwt.sign({ payload }, secret,
  //  options = {expirenation-date: '30d' , algorithm : 'HS256' or more});
  const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: '30d',
  });

  res.status(200).json({
    successful: true,
    msg: 'user created',
    token,
  });
};

const Dashboard = async (req, res) => {
  const luckyNumber = Math.floor(Math.random() * 100);
  res.status(200).json({
    msg: `hello ${req.user.username}`,
    secret: `your luckyNumber is ${luckyNumber}`,
  });
};

module.exports = {
  login,
  Dashboard,
};
