const express = require("express");
const router = express.Router();

const controller = require("./auth.controller");
const authService = require("./auth.service");
const validate = require("../../middlewares/validate.middleware");
const authenticate = require("../../middlewares/auth.middleware");
const { requireAdmin } = require("../../middlewares/authorize.middleware");
const { loginLimiter } = require("../../middlewares/rateLimit.middleware");
const asyncHandler = require("../../utils/asyncHandler");
const { registerSchema, loginSchema, updatePasswordSchema } = require("./auth.validation");

// Registration is open only while no account exists (first-run setup).
// After that, only a logged-in admin can create accounts.
const firstRunOrAdmin = asyncHandler(async (req, res, next) => {
  if (await authService.isFirstRun()) return next();
  return authenticate(req, res, (err) => (err ? next(err) : requireAdmin(req, res, next)));
});

router.get("/setup", controller.setupStatus);
router.post("/register", loginLimiter, firstRunOrAdmin, validate(registerSchema), controller.register);
router.post("/login", loginLimiter, validate(loginSchema), controller.login);
router.post("/logout", controller.logout);
router.get("/me", authenticate, controller.me);
router.put("/password", authenticate, validate(updatePasswordSchema), controller.updatePassword);

module.exports = router;
