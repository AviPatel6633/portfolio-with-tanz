const rateLimit = require("express-rate-limit");

const json = (message) => ({ success: false, message, errors: [] });

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 500,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: json("Too many requests, please try again later."),
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: json("Too many login attempts. Try again in 15 minutes."),
});

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: json("Too many messages sent. Please try again later."),
});

module.exports = apiLimiter;
module.exports.apiLimiter = apiLimiter;
module.exports.loginLimiter = loginLimiter;
module.exports.contactLimiter = contactLimiter;
