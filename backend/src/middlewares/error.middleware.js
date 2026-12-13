const logger = require("../utils/logger");

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal Server Error";
  let errors = Array.isArray(err.errors) ? err.errors : [];

  if (err.name === "CastError") {
    message = `Resource not found with id ${err.value}`;
    statusCode = 404;
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "value";
    message = `${field} already exists`;
    statusCode = 400;
  }

  if (err.name === "ValidationError" && err.errors) {
    errors = Object.values(err.errors).map((val) => ({ field: val.path, message: val.message }));
    message = errors.map((e) => e.message).join(", ");
    statusCode = 400;
  }

  if (err.name === "MulterError") {
    statusCode = 400;
    message = err.code === "LIMIT_FILE_SIZE" ? "File is too large" : err.message;
  }

  if (statusCode >= 500) {
    logger.error(`${req.method} ${req.originalUrl} -> ${err.stack || err.message}`);
    if (process.env.NODE_ENV === "production") message = "Internal Server Error";
  }

  const response = { success: false, message, errors };
  if (process.env.NODE_ENV === "development") response.stack = err.stack;

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
