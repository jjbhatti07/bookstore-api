const express = require('express');
const router = express.Router();
const { bookValidationRules, validate } = require('../validators/bookValidator');
const {
  getAllBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

router.get('/', getAllBooks);
router.get('/:id', getBook);
router.post('/', bookValidationRules(), validate, createBook);
router.put('/:id', (req, res, next) => {
  console.log('PUT ROUTE HIT', req.params.id);
  next();
}, updateBook);
router.delete('/:id', deleteBook);

module.exports = router;