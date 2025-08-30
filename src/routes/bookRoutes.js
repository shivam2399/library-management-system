const express = require('express');
const router = express.Router();
const { getBorrowedBooks, addBook, returnBook } = require('../controllers/bookController');

router.route('/').get(getBorrowedBooks).post(addBook);
router.route('/:id/return').put(returnBook);

module.exports = router;
