const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.put('/:id/wishlist/:bookId', userController.addToWishlist);
router.delete('/:id/wishlist/:bookId', userController.removeFromWishlist);
router.delete('/:id', userController.deleteUser);

module.exports = router;