const express = require('express');
const router = express.Router();
const { createMessage, getMessages, deleteMessage } = require('./message.controller');
const authenticate = require('../../middlewares/auth.middleware');

router.post('/', createMessage);
router.get('/', authenticate, getMessages);
router.delete('/:id', authenticate, deleteMessage);

module.exports = router;
