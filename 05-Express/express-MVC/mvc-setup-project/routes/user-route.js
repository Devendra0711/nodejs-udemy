//!! Routes
// The routes define the endpoints and map them to the appropriate controller functions.

const express = require('express');
const userController = require('../controllers/user-controller');

const router = express.Router();

router.get('/', userController.getUsers); // Route to get all users
router.post('/users', userController.createUser); // Route to create a user

module.exports = router;