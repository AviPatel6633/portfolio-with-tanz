const express = require("express");
const multer = require("multer");
const router = express.Router();
const authenticate = require("../../middlewares/auth.middleware");
const { requireAdmin } = require("../../middlewares/authorize.middleware");
const asyncHandler = require("../../utils/asyncHandler");
const ApiError = require("../../utils/ApiError");
const ApiResponse = require("../../utils/ApiResponse");
const { saveFile, ALLOWED_TYPES } = require("./upload.storage");

const MAX_MB = Number(process.env.UPLOAD_MAX_MB || 5);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_MB * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_TYPES.includes(file.mimetype)) return cb(null, true);
    cb(new ApiError(400, "Only JPG, PNG, WEBP, GIF images and PDF files are allowed"));
  },
});

router.post(
  "/",
  authenticate,
  requireAdmin,
  upload.single("file"),
  asyncHandler(async (req, res) => {
    if (!req.file) throw new ApiError(400, "No file uploaded (use form field 'file')");
    const saved = await saveFile(req.file);
    res.status(201).json(new ApiResponse(201, "File uploaded", saved));
  }),
);

module.exports = router;
