const express = require('express');
const {BOOKS} = require('../db/book.db');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(BOOKS);
});

router.get('/:id', (req, res) => {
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

  const book = BOOKS.find((e) => e.id === id);

  // SELECT * from books where id = {id}

  // why here we write for find ? bcoz .find() method is used on an array to return the first element that matches a condition.

  // .find() → loops through each element (e).

  // (e) => e.id === id → checks if the element’s id matches the variable id.

  if (!book)
    return res
      .status(404)
      .json({ error: `Book ${id} does not have in database` });
  return res.json(book);
});


router.post('/', (req, res) => {
  const { title, author } = req.body;
  if (!title || title === '')
    return res.status(400).json({ error: `Title is required` });

  if (!author || author === '')
    return res.status(400).json({ error: `Author is required` });

  const id = BOOKS.length + 1;

  const book = { id, title, author }; // define how we need our book into the db.
  BOOKS.push(book);
  return res.status(201).json({ message: `Book created successfully`, id });
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id))
    return res
      .status(400)
      .json({ error: `Bad Request: Id must be a type of Number` });

  const indexToDelete = BOOKS.findIndex((e) => e.id === id);
  if (indexToDelete < 0)
    return res.status(404).json({ error: `Book with ${id} does not exists ` });

  BOOKS.splice(indexToDelete, 1);
  return res.status(200).json({ message: `Book Deleted` });
});

module.exports = router;