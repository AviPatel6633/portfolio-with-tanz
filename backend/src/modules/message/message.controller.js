const Message = require('./message.model');
const ApiResponse = require("../../utils/ApiResponse");

exports.createMessage = async (req, res) => {
  try {
    const newMessage = await Message.create(req.body);
    res.status(201).json(new ApiResponse(201, "Message received successfully", newMessage));
  } catch (error) {
    res.status(400).json(new ApiResponse(400, error.message));
  }
};

exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.status(200).json(new ApiResponse(200, "Messages fetched successfully", messages));
  } catch (error) {
    res.status(500).json(new ApiResponse(500, error.message));
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.status(200).json(new ApiResponse(200, "Message deleted successfully"));
  } catch (error) {
    res.status(500).json(new ApiResponse(500, error.message));
  }
};
