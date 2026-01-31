const express = require('express');
const router = express.Router();
const bookController = require('../controllers/book.controller');
const { isAdmin } = require('../middleware/auth.middleware');

router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getBookById);
router.post('/', isAdmin, bookController.createBook);
router.put('/:id', isAdmin, bookController.updateBook);
router.delete('/:id', isAdmin, bookController.deleteBook);

module.exports = router;
