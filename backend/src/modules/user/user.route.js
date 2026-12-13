const express = require("express");
const router = express.Router();
const userController = require("./user.controller");

const authenticate = require("../../middlewares/auth.middleware");
const { requireAdmin } = require("../../middlewares/authorize.middleware");

router.get("/", authenticate, requireAdmin, userController.getUsers);

module.exports = router;
