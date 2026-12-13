const { ZodError } = require("zod");
const ApiError = require("../utils/ApiError");

const formatIssues = (issues) =>
  issues.map((i) => ({ field: i.path.join("."), message: i.message }));

const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body ?? {});
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = formatIssues(error.issues);
      const message = errors.map((e) => (e.field ? `${e.field}: ${e.message}` : e.message)).join(", ");
      return next(new ApiError(400, message || "Validation error", errors));
    }
    next(error);
  }
};

module.exports = validate;
