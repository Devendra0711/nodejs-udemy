// middleware 

//? Middleware in Node.js is a function that has access to the request (req) and response (res) objects, as well as the next function in the application’s request-response cycle. Middleware is commonly used in frameworks like Express.js to handle tasks such as logging, authentication, error handling, and more.

//? Middleware always run in sequence.

//? They can:
//? Read the 'Req' and modify the req and res objects.
//? Middleware can terminate 'req' 'Res' cycle.
//? Call the next middleware in the stack.

//? Types of Middleware
//? Middleware can be categorized into the following types:

//? Application-level middleware: Defined at the application level.
//? Router-level middleware: Defined at the router level.
//? Built-in middleware: Provided by Express.js (e.g., express.json()).
//? Error-handling middleware: Handles errors in the application.
//? Third-party middleware: Middleware provided by external libraries.


//!!!! IMPORTANT

//todo -> Book store AP Project

//!! Built-in Middleware
// Express provides built-in middleware for common tasks.

// Example:
const express = require('express');
const app1 = express();

// Use built-in middleware to parse JSON
app1.use(express.json());

app1.post('/data', (req, res) => {
  console.log(req.body); // Access parsed JSON data
  res.send('Data received');
});

app1.listen(3000, () => {
  console.log('Server is running on port 3000');
});

//? Explanation:
//? express.json(): Parses incoming JSON payloads and makes the data available in req.body.

//!! Router-Level Middleware
// Middleware can be applied to specific routers.

// Example:
const express = require('express');
const app2 = express();
const router = express.Router();

// Define router-level middleware
router.use((req, res, next) => {
  console.log('Router-level middleware');
  next();
});

router.get('/user', (req, res) => {
  res.send('User route');
});

app2.use('/api', router);

app2.listen(3000, () => {
  console.log('Server is running on port 3000');
});


//? Explanation:
//? The middleware is applied only to routes handled by the router.
//? Requests to /api/user will trigger the middleware.

//!! Error-Handling Middleware
// Error-handling middleware is used to catch and handle errors in the application.

// Example:

const express = require('express');
const app3 = express();

// Define a route
app3.get('/', (req, res) => {
  throw new Error('Something went wrong!'); // Step 1
});

// Error-handling middleware
app3.use((err, req, res, next) => { // Step 2
  console.error(err.message); // Step 3
  res.status(500).send('Internal Server Error'); // Step 4
});

app3.listen(3000, () => {
  console.log('Server is running on port 3000');
});

//!! Creating and Using Middleware
// Example:

const express = require('express'); // Step 1
const app4 = express(); // Step 2

// Step 3: Define middleware
const loggerMiddleware = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // Step 4
};

// Step 5: Use middleware
app4.use(loggerMiddleware);

app4.get('/', (req, res) => {
  res.send('Hello, World!');
});

app4.listen(3000, () => {
  console.log('Server is running on port 3000');
});

//? Step-by-Step Explanation:
//? Import Express: The express module is imported to create the application.
//? Create an Express Application: The app object is created using express().
//? Define Middleware: A middleware function loggerMiddleware is defined. It logs the HTTP method and URL of the incoming request.
//? Call next: The next function is called to pass control to the next middleware or route handler.
//? Use Middleware: The app.use method registers the middleware globally for all routes.
//? Define a Route: A route is defined to handle GET requests to /.
//? Start the Server: The server listens on port 3000.


//!! Third-Party Middleware
// You can use middleware provided by third-party libraries, such as morgan for logging.

// Example:
const express = require('express');
const morgan = require('morgan'); // Step 1
const app5 = express();

app5.use(morgan('dev')); // Step 2

app5.get('/', (req, res) => {
  res.send('Hello, World!');
});

app5.listen(3000, () => {
  console.log('Server is running on port 3000');
});

//? Explanation:
//? Install and Import morgan: morgan is a third-party middleware for logging HTTP requests.
//? Use morgan Middleware: The app.use method registers morgan to log requests in the dev format.


//!! Middleware Execution Flow
// Middleware functions are executed in the order they are defined. If next is not called, the request-response cycle ends, and subsequent middleware or route handlers are not executed.

// Example:
const express = require('express');
const app = express();

app.use((req, res, next) => {
  console.log('Middleware 1');
  next();
});

app.use((req, res, next) => {
  console.log('Middleware 2');
  next();
});

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
//? Explanation:
//? The request passes through Middleware 1, then Middleware 2, and finally reaches the route handler.



//? Key Points
//? Middleware functions are executed in the order they are defined.
//? Always call next() to pass control to the next middleware or route handler.
//? Middleware can be applied globally, to specific routes, or to routers.
//? Error-handling middleware is defined with four parameters (err, req, res, next).
//? Use built-in and third-party middleware for common tasks like parsing JSON, logging, etc.




//? Request
//?    ↓
//? Check Auth
//?    ├── Not logged in → 401/403 Forbidden
//?    └── Logged in
//?          ├── Not authorized (wrong role) → 403 Forbidden
//?          └── Authorized (ADMIN) → Allow access




//! 🧭 Flow Explanation
//? 1️⃣ request
// A user sends a request to the server — e.g., accessing /admin/dashboard.

//? 2️⃣ check auth
// The server checks whether the request has valid authentication details (like a JWT token, session cookie, or API key).

//? 3️⃣ not logged in → Forbidden (403 or 401)
// If the user is not logged in or the token/session is missing or invalid:
// → The server responds with something like:

//? 401 Unauthorized
// or
//? 403 Forbidden
// meaning “You need to log in first.”

//? 4️⃣ authorized → you are not authorized
// If the user is logged in, then the system checks if the user has permission to perform that specific action.

// If the user does not have permission (e.g., they are a normal user trying to access admin data):
// → The server responds:
//? 403 Forbidden
// with a message like “You are not authorized to access this resource.”

//? 5️⃣ ADMIN
// If the user is logged in ✅ and has the required role (e.g., ADMIN),
// → The request proceeds successfully, and the server returns the requested data.       

//!!! IMPORTANT
//? visit https://expressjs.com/en/guide/writing-middleware.html and understand more about middleware.

// Again see this video named "Advanced middleware concepts and custom middleware implementation" after completeing the Books project.


//!! 3rd party modules OR custom modules('../../.......js')

//? named exports and default exports

//? Named export 
//   - exports.<name> = value (where value will be fun, string anything.)

//? if we have to import it-
// const { <name> } = require('./module_name')
// const importableName = require('./module_name')
// importableName.<name>

//? one js file can have only one default module & default exports don't have any name.

//? if u want to use default exports you need to use "module" keyword with that.


//Example:-
module.exports = function () {
  console.log('Hi New deault export is created');
};

