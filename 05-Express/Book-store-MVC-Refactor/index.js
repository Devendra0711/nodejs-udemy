const express = require('express');
const { loggerMiddleware } = require('./middleware/logger.middleware');
const bookRouter = require('./routes/books.routes');

const app = express();
const port = 8000;

// Middleware
app.use(express.json());
app.use(loggerMiddleware)

// Routes
app.use('/books', bookRouter);

app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
