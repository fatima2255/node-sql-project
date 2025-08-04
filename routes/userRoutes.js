const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// to add users in table
router.post('/add', userController.createUser);

module.exports = router;