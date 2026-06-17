const User = require('../models/user');
const { BadRequest, Unauthenticated } = require('../errors');
const { StatusCodes } = require('http-status-codes');

const register = async (req, res) => {
  const user = await User.create({ ...req.body });
  const token = user.createJWT();
  res
    .status(StatusCodes.CREATED)
    .json({ token, name: user.name, id: user._id });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  // check if email and password are provided
  // if not, throw a BadRequest error
  if (!email || !password) {
    throw new BadRequest('Please provide all values');
  }

  // find the user by email
  // using the findOne method from mongoose
  const user = await User.findOne({ email });
  if (!user) {
    throw new Unauthenticated('Invalid credentials');
  }

  // compare the password
  // using the comparePassword method defined in the User schema
  const isPasswordCorrect = await user.comparePassword(password);
  if (!isPasswordCorrect) {
    throw new Unauthenticated('Invalid credentials');
  }

  // if everything is correct, create a JWT token
  // using the createJWT method defined in the User schema
  const token = user.createJWT();

  res.status(StatusCodes.OK).json({
    user: { name: user.name, id: user._id },
    token,
  });
};

const getAllUsers = async (req, res) => {
  const users = await User.find({}).select('-password');
  if (!users || users.length === 0) {
    throw new BadRequest('No users found');
  }
  res.status(StatusCodes.OK).json({ users, count: users.length });
};

module.exports = {
  register,
  login,
  getAllUsers,
};
