const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: './.env' });
const app = express();

app.use(express.json());

app.use('/books', require('./routes/books'));

app.get('/', (req, res) => {
  res.send('Bookstore API is running...');
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(5000, () => console.log('Server running on port 5000'));
  })
  .catch(err => {
    console.log('Error:', err.message);
  });