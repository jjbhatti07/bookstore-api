# Bookstore REST API

A simple RESTful API for managing a bookstore built with Node.js, Express.js, and MongoDB.

## Tech Stack
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Project Structure
```
bookstore-api/
├── app.js
├── seeder.js
├── routes/
│   └── books.js
├── models/
│   └── Book.js
├── controllers/
│   └── bookController.js
├── .env
└── .gitignore
```

## How to Run Locally

1. Clone the repository
2. Install dependencies:
```bash
npm install
```
3. Create `.env` file and add:
```
MONGO_URI=your_mongodb_connection_string
```
4. Run the server:
```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /books | Get all books |
| GET | /books/:id | Get single book |
| POST | /books | Add new book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |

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

## Author
Junaid Abbas
DevelopersHub Backend Development Internship - Phase 2