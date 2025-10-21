//!! Main Application File
// The app.js file initializes the application and sets up middleware, routes, and the view engine.

const express = require('express');
const userRoutes = require('./routes/user-route');

const app = express();

//? Middleware
app.use(express.urlencoded({ extended: true })); // Parse form data

//? Set view engine
app.set('view engine', 'ejs');
app.set('views', './views');

//? Routes
app.use('/', userRoutes);

//? Start the server
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
