const mongoose = require('mongoose');

const UserShcema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
    maxLength: [30, 'Name cannot be more than 30 characters'],
    match: [
      // ^ = start of string
      //  [a-zA-Z ] = any letter or space
      //  * = 0 or more times
      //  $ = end of string
      /^[a-zA-Z ]*$/,
      'Please provide a valid name with alphabets and spaces only',
    ],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minLength: [8, 'Password should be at least 6 characters'],
    trim: true,
    select: false,
    match: [
      // ^ = start of string
      //  (?=.*[a-z]) = at least one lowercase letter
      //  (?=.*[A-Z]) = at least one uppercase letter
      //  (?=.*\d) = at least one digit
      //  (?=.*[@$!%*?&]) = at least one special character
      //  [A-Za-z\d@$!%*?&] = any letter, digit or special character
      //  {8,} = at least 8 characters
      //  $ = end of string

      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    ],
  },
});

module.exports = mongoose.model('User', UserShcema);