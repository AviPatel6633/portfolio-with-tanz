const express = require("express");
const router = express.Router();

const controller = require("./role.controller");
const authenticate = require("../../middlewares/auth.middleware");
const { requireAdmin } = require("../../middlewares/authorize.middleware");

router.use(authenticate, requireAdmin);
router.post("/", controller.createRole);
router.get("/", controller.getRoles);
router.put("/:id", controller.updateRole);

module.exports = router;
