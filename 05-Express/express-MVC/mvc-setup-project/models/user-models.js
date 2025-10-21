//!!  Model (Data Layer)
// The model defines the structure of the data and interacts with the database.

const users = []; // Simulating a database

module.exports = {
  getAllUsers: () => users, // Fetch all users
  addUser: (user) => users.push(user), // Add a new user
};