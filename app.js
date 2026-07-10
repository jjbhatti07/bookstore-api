const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: './.env' });
// MONGO_URI loaded from .env file

const app = express();

app.use(express.json());
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use('/books', require('./routes/books'));
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);
app.get('/', (req, res) => {
  res.send('Bookstore API is running...');
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(5000, () => console.log('Server running on port 5000'));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    if (err.reason && err.reason.servers) {
      for (const [address, server] of err.reason.servers) {
        console.error(`Server ${address}:`, server.error);
      }
    }
  });