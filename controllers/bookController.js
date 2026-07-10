const Book = require('../models/Book');

// Get all books with search and pagination
exports.getAllBooks = async (req, res) => {
  try {
    const { search, author, page = 1, limit = 5 } = req.query;
    let query = {};

    if (search) query.title = { $regex: search, $options: 'i' };
    if (author) query.author = { $regex: author, $options: 'i' };

    const total = await Book.countDocuments(query);
    const books = await Book.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      success: true,
      count: books.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      data: books
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get single book
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.json({ success: true, data: book });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Create book
exports.createBook = async (req, res) => {
  try {
    const { title, author, price, isbn, publishedDate } = req.body;

    // Validate required fields
    if (!title || !author || !price || !isbn || !publishedDate) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // Check duplicate ISBN
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(400).json({ success: false, message: 'Book with this ISBN already exists' });
    }

    const book = await Book.create(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// Update book
exports.updateBook = async (req, res) => {
  try {
    console.log('UPDATE BOOK HIT', req.params.id, req.body);
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });

    // Validate price if provided
    if (req.body.price !== undefined && req.body.price < 0) {
      return res.status(400).json({ success: false, message: 'Price cannot be negative' });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: false }
    );

    res.json({ success: true, data: updatedBook });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// Delete book
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });

    await Book.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};