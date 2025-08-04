const userService = require('../services/userService');

const createUser = async (req, res) => {
    try {
        const { fname, lname, email, password, contact} = req.body;
        //console.log('Request Body:', req.body);
        const newUser = await userService.createUser({ fname, lname, email, password, contact });

        res.status(201).json({ message: 'User created', user: newUser });
    } catch (error) {
        console.error('Create User Error:', error.message);
        res.status(500).json({ error: 'Failed to create user', details: error.message });
    }
};

module.exports = { createUser };
