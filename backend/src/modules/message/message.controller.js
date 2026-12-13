const Message = require("./message.model");
const ApiResponse = require("../../utils/ApiResponse");
const ApiError = require("../../utils/ApiError");
const asyncHandler = require("../../utils/asyncHandler");

const createMessage = asyncHandler(async (req, res) => {
  const { website, ...data } = req.body;
  // Bots fill the hidden honeypot field: answer as if it worked, but store nothing.
  if (website) return res.status(201).json(new ApiResponse(201, "Message received successfully"));
  await Message.create(data);
  res.status(201).json(new ApiResponse(201, "Message received successfully"));
});

const getMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 }).lean();
  res.json(new ApiResponse(200, "Messages fetched successfully", messages));
});

const setRead = asyncHandler(async (req, res) => {
  const msg = await Message.findByIdAndUpdate(req.params.id, { isRead: req.body.isRead }, { new: true });
  if (!msg) throw new ApiError(404, "Message not found");
  res.json(new ApiResponse(200, "Message updated", msg));
});

const deleteMessage = asyncHandler(async (req, res) => {
  const msg = await Message.findByIdAndDelete(req.params.id);
  if (!msg) throw new ApiError(404, "Message not found");
  res.json(new ApiResponse(200, "Message deleted successfully"));
});

module.exports = { createMessage, getMessages, setRead, deleteMessage };
