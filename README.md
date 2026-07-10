# Bookstore REST API

A RESTful API for managing a bookstore built with Node.js, Express.js, and MongoDB Atlas.

## Tech Stack
- Node.js
- Express.js 4
- MongoDB Atlas
- Mongoose
- express-validator

## Project Structure
```
bookstore-api/
├── app.js
├── routes/
│   ├── books.js
│   └── users.js
├── models/
│   ├── Book.js
│   └── User.js
├── controllers/
│   ├── bookController.js
│   └── userController.js
├── validators/
│   └── bookValidator.js
├── .env.example
├── .gitignore
└── README.md
```

## How to Run Locally

1. Clone the repository:
```bash
git clone https://github.com/jjbhatti07/bookstore-api.git
cd bookstore-api
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
MONGO_URI=your_mongodb_connection_string
```

4. Run the server:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## API Endpoints

### Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /books | Get all books |
| GET | /books/:id | Get single book |
| POST | /books | Add new book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |

### Users (Bonus)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users | Get all users |
| GET | /users/:id | Get single user with wishlist |
| POST | /users | Create new user |
| PUT | /users/:id/wishlist/:bookId | Add book to wishlist |
| DELETE | /users/:id/wishlist/:bookId | Remove book from wishlist |
| DELETE | /users/:id | Delete user |

## Sample Request (POST /books)
```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "price": 20,
  "isbn": "1234567890",
  "publishedDate": "2018-10-16"
}
```

## Sample Response
```json
{
  "success": true,
  "data": {
    "_id": "6a478b16d1aeb68f966c4c2b",
    "title": "Atomic Habits",
    "author": "James Clear",
    "price": 20,
    "isbn": "1234567890",
    "publishedDate": "2018-10-16T00:00:00.000Z",
    "createdAt": "2026-07-03T10:12:38.292Z",
    "updatedAt": "2026-07-03T10:12:38.292Z"
  }
}
```

## Search and Pagination

Search by title:
```
GET /books?search=atomic
```

Search by author:
```
GET /books?author=clear
```

Pagination:
```
GET /books?page=1&limit=5
```

## Validation Rules
- All fields required for POST (title, author, price, isbn, publishedDate)
- Price cannot be negative
- ISBN must be unique
- Date format: YYYY-MM-DD

## Bonus Features
- Search by title and author
- Pagination
- Input validation using express-validator
- User model with wishlist functionality
- Duplicate ISBN check

## Author
**Junaid Abbas**  
DevelopersHub Backend Development Internship - Phase 2  
Deadline: 21st July 2026