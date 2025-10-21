//!! Controller (Logic Layer)
// The controller handles user requests and interacts with the model.

const userModel = require('../models/user-models');

module.exports = {
  getUsers: (req, res) => {
    const users = userModel.getAllUsers();
    res.render('index', { users }); // Pass data to the view
  },
  createUser: (req, res) => {
    const { name } = req.body;
    userModel.addUser({ name });
    res.redirect('/'); // Redirect to the home page
  },
};