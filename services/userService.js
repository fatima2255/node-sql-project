const User = require('../models/userModel');

const createUser = async ({ fname, lname, email, password, contact}) => {
  try {
    const newUser = await User.create({ fname, lname, email, password, contact });
    console.log('New User Created:', newUser);
    return newUser;
  } catch (error) {
    throw error;
  }
};

module.exports = { createUser };
