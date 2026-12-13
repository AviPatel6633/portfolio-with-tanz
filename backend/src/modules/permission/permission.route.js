const express = require("express");
const router = express.Router();

const controller = require("./permission.controller");
const authenticate = require("../../middlewares/auth.middleware");
const { requireAdmin } = require("../../middlewares/authorize.middleware");

router.use(authenticate, requireAdmin);
router.post("/", controller.createPermission);
router.get("/", controller.getPermissions);

module.exports = router;
