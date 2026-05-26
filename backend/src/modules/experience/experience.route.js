const express = require('express');
const router = express.Router();
const controller = require('./experience.controller');
const authenticate = require("../../middlewares/auth.middleware");

// Public routes
router.get('/', controller.getAll);
router.get('/:id', controller.getById);

// Protected routes (admin only ideally)
router.post('/', authenticate, controller.create);
router.put('/:id', authenticate, controller.update);
router.delete('/:id', authenticate, controller.remove);

module.exports = router;
