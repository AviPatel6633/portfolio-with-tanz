const asyncHandler = require("../../utils/asyncHandler");
const service = require("./experience.service");
const ApiResponse = require("../../utils/ApiResponse");

const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAll();
  res.status(200).json(new ApiResponse(200, "Fetched successfully", data));
});

const getById = asyncHandler(async (req, res) => {
  const data = await service.getById(req.params.id);
  res.status(200).json(new ApiResponse(200, "Fetched successfully", data));
});

const create = asyncHandler(async (req, res) => {
  const data = await service.create(req.body);
  res.status(201).json(new ApiResponse(201, "Created successfully", data));
});

const update = asyncHandler(async (req, res) => {
  const data = await service.update(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, "Updated successfully", data));
});

const remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.id);
  res.status(200).json(new ApiResponse(200, "Deleted successfully", null));
});

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
