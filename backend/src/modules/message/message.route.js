const express = require("express");
const router = express.Router();
const controller = require("./message.controller");
const authenticate = require("../../middlewares/auth.middleware");
const { requireAdmin } = require("../../middlewares/authorize.middleware");
const { contactLimiter } = require("../../middlewares/rateLimit.middleware");
const validate = require("../../middlewares/validate.middleware");
const { messageSchema, readSchema } = require("./message.validation");

router.post("/", contactLimiter, validate(messageSchema), controller.createMessage);
router.get("/", authenticate, requireAdmin, controller.getMessages);
router.patch("/:id/read", authenticate, requireAdmin, validate(readSchema), controller.setRead);
router.delete("/:id", authenticate, requireAdmin, controller.deleteMessage);

module.exports = router;
