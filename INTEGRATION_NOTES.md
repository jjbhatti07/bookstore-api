# How to wire these new files into your existing project

## 1. Install express-validator
```bash
npm install express-validator
```

## 2. Update `routes/books.js`
Add the import at the top:
```js
const { bookValidationRules, validate } = require('../validators/bookValidator');
```
Then add `bookValidationRules(), validate` as middleware on the routes that accept a body:
```js
router.post('/', bookValidationRules(), validate, bookController.createBook);
router.put('/:id', bookValidationRules(), validate, bookController.updateBook);
```
Leave GET and DELETE routes unchanged (no body to validate).

## 3. Update `app.js`
Add the new users route alongside your existing books route:
```js
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);
```

## 4. Files added
- `validators/bookValidator.js` — express-validator rules + validation middleware
- `models/User.js` — second model, has a `wishlist` field referencing `Book`
- `controllers/userController.js` — CRUD + add/remove book from wishlist
- `routes/users.js` — routes for the User model

## 5. Test validation
Send a POST /books with a missing field (e.g. no `price`) — you should now get:
```json
{
  "success": false,
  "errors": [{ "field": "price", "message": "Price is required" }]
}
```

## 6. Test the User–Book association
```bash
# create a user
POST /users  { "name": "Ali", "email": "ali@test.com", "password": "123456" }

# add a book to their wishlist
PUT /users/:userId/wishlist/:bookId

# fetch the user — wishlist will show populated book details
GET /users/:userId
```