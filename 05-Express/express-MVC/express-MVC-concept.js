// !! MVC Architecture in Node.js (Model-View-Controller)

//? // MVC (Model-View-Controller) is a design pattern used to separate the concerns of an application into three interconnected components:-
//1. Model:- What user sees, what files you need to put in this Views folder(React, HTML,CSS,JS). Its basically static.
//2. View:- Database Entity
//3. Controller:- What needs to be done.For Example:- If a user need to get all the books OR create a new book it sends the req to controlleer then controller will handle it and talk to models. 

//? Controller will do lot of things, Authentication check, logging on top of it,Validate teh req if everything is good or not,Wheather a user have permission(entitlemnent) to delete book or not, which database entitty it has to look up,How to store the data.
 
//!! Components of MVC

//?  Model
// Represents the data and business logic of the application.
// Interacts with the database to fetch, create, update, or delete data.
//todo Example: A User model that defines the structure of user data.

//?  View
// Represents the user interface (UI) of the application.
// Displays data to the user and collects user input.
//todo Example: HTML templates, EJS, or any front-end framework.

//? Controller
// Handles user requests, processes them, and determines the appropriate response.
// Interacts with the Model to retrieve or manipulate data.
// Sends the data to the View for rendering.

//!! How MVC Works in Node.js
// User Interaction: The user interacts with the application (e.g., submits a form or clicks a button).

// Controller: The controller receives the user request, processes it, and interacts with the Model.

// Model: The model performs the necessary operations (e.g., database queries) and returns the data to the controller.

// View: The controller sends the data to the view, which renders the response and displays it to the user.

//          Request              Request
// views ---------> controller   -------> models
//          Response               Response
// <---- <---------            <-----------




// Model: Manages the data, logic, and rules of the application.
// View: Handles the presentation layer (what the user sees).
// Controller: Acts as an intermediary between the Model and the View, handling user input and updating the Model and View accordingly.
// Using the MVC pattern in Node.js helps in organizing the codebase, making it modular, scalable, and easier to maintain.


//!!  Setting Up MVC in Node.js
// todo:-> Build a small project to understand the flow

//? Step-by-Step Explanation

//? Model:
// The user-model.js file simulates a database and provides methods to interact with the data (e.g., getAllUsers and addUser).

//? Controller:
// The user-controller.js file handles the logic for fetching and adding users. It interacts with the model to retrieve or modify data and sends the data to the view.

//? View:
// The index.ejs file renders the user data and provides a form for adding new users.

//? Routes:
// The userRoutes.js file defines the endpoints (/ and users) and maps them to the appropriate controller functions.

//? Main Application:
// The index.js file sets up the Express application, middleware, routes, and the view engine.

//! Benefits of MVC in Node.js
// Separation of Concerns: Each component (Model, View, Controller) has a specific responsibility.
// Scalability: The modular structure makes it easier to scale the application.
// Reusability: Models and controllers can be reused across different parts of the application.
// Maintainability: The code is organized and easier to maintain.

//! Summary
// Model: Manages data and business logic.
// View: Handles the presentation layer.
// Controller: Acts as an intermediary between the Model and View.
// Routes: Define the endpoints and map them to controllers.
// This structure is widely used in Node.js applications to ensure clean, modular, and maintainable code.