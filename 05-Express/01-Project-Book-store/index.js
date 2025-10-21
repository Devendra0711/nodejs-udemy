const express = require('express');

const app = express();
const port = 8000;

// In Memory DB
const books = [
  { id: 1, title: 'Book One', author: 'Author One' },
  { id: 2, title: 'Book Two', author: 'Author Two' },
];
app.use(express.json());
//-----
// Routes
app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id))
    return res
      .status(400)
      .json({ error: `Bad Request: Id must be a type of Number` });

  // When we use a route parameter like ':id', the value we put in its place becomes available as 'req.params.id'.

  // For example:
  //   '/books/:id'      → req.params.id
  //   '/books/devendra' → req.params.devendra
  //   '/books/xyz'      → req.params.xyz
  //   '/books/author'   → req.params.author

  const book = books.find((e) => e.id === id);

  // SELECT * from books where id = {id}

  // why here we write for find ? bcoz .find() method is used on an array to return the first element that matches a condition.

  // .find() → loops through each element (e).

  // (e) => e.id === id → checks if the element’s id matches the variable id.

  if (!book)
    return res
      .status(404)
      .json({ error: `Book with ${id} does not have in database` });
  return res.json(book);
});

app.post('/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || title === '')
    return res.status(400).json({ error: `Title is required` });

  if (!author || author === '')
    return res.status(400).json({ error: `Author is required` });

  const id = books.length + 1;

  const book = { id, title, author }; // define how we need our book into the db.
  books.push(book);
  return res.status(201).json({ message: `Book created successfully`, id });
});

app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id))
    return res
      .status(400)
      .json({ error: `Bad Request: Id must be a type of Number` });

  const indexToDelete = books.findIndex((e) => e.id === id);
  if (indexToDelete < 0)
    return res.status(404).json({ error: `Book with ${id} does not exists ` });

  books.splice(indexToDelete, 1);
  return res.status(200).json({ message: `Book deleted` });
});

app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
