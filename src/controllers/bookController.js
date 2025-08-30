const Book = require('../models/book');

exports.getBorrowedBooks = async (req, res) => {
  try {
    const borrowedBooks = await Book.findAll({ where: { returnedAt: null }, order: [['takenAt', 'DESC']] });
    const booksWithFines = borrowedBooks.map(book => {
      const diffMs = new Date() - new Date(book.takenAt);
      const diffHours = Math.floor(diffMs / (3600 * 1000));
      const fine = diffHours > 0 ? diffHours * 10 : 0;
      return { ...book.toJSON(), fine };
    });
    res.status(200).json(booksWithFines);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch books' });
  }
};

exports.addBook = async (req, res) => {
  try {
    const { name, author } = req.body;
    const newBook = await Book.create({ name, author, takenAt: new Date() });
    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add book' });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    if (book.returnedAt) return res.status(400).json({ error: 'Book already returned' });
    book.returnedAt = new Date();
    await book.save();
    res.status(200).json({ message: 'Book returned successfully', book });
  } catch (error) {
    res.status(500).json({ error: 'Failed to return book' });
  }
};
