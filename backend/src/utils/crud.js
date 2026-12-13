const express = require("express");
const asyncHandler = require("./asyncHandler");
const ApiError = require("./ApiError");
const ApiResponse = require("./ApiResponse");
const authenticate = require("../middlewares/auth.middleware");
const { requireAdmin } = require("../middlewares/authorize.middleware");
const validate = require("../middlewares/validate.middleware");

/**
 * Builds a standard REST router for a content model:
 *   GET    /       public  list (sorted)
 *   GET    /:id    public  single
 *   POST   /       admin   create  (validated with `schema`)
 *   PUT    /:id    admin   update  (validated with `schema.partial()`)
 *   DELETE /:id    admin   delete
 */
const createCrudRouter = ({ Model, schema, sort = { createdAt: -1 }, label = "Resource" }) => {
  const router = express.Router();

  const findOr404 = async (id) => {
    const doc = await Model.findById(id);
    if (!doc) throw new ApiError(404, `${label} not found`);
    return doc;
  };

  router.get(
    "/",
    asyncHandler(async (req, res) => {
      const data = await Model.find().sort(sort).lean();
      res.json(new ApiResponse(200, "Fetched successfully", data));
    }),
  );

  router.get(
    "/:id",
    asyncHandler(async (req, res) => {
      const data = await findOr404(req.params.id);
      res.json(new ApiResponse(200, "Fetched successfully", data));
    }),
  );

  router.post(
    "/",
    authenticate,
    requireAdmin,
    validate(schema),
    asyncHandler(async (req, res) => {
      const data = await Model.create(req.body);
      res.status(201).json(new ApiResponse(201, "Created successfully", data));
    }),
  );

  router.put(
    "/:id",
    authenticate,
    requireAdmin,
    validate(schema.partial()),
    asyncHandler(async (req, res) => {
      const data = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!data) throw new ApiError(404, `${label} not found`);
      res.json(new ApiResponse(200, "Updated successfully", data));
    }),
  );

  router.delete(
    "/:id",
    authenticate,
    requireAdmin,
    asyncHandler(async (req, res) => {
      const data = await Model.findByIdAndDelete(req.params.id);
      if (!data) throw new ApiError(404, `${label} not found`);
      res.json(new ApiResponse(200, "Deleted successfully", null));
    }),
  );

  return router;
};

module.exports = { createCrudRouter };
