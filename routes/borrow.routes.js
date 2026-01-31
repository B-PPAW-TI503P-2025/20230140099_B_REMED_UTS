const express = require('express');
const router = express.Router();
const borrowController = require('../controllers/borrow.controller');
const { isUser } = require('../middleware/auth.middleware');

router.post('/', isUser, borrowController.borrowBook);

module.exports = router;
