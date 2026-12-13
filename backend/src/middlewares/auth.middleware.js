const jwt = require("jsonwebtoken");
const User = require("../modules/user/user.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const getToken = (req) => {
  if (req.cookies?.token) return req.cookies.token;
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) return header.slice(7);
  return null;
};

const authenticate = asyncHandler(async (req, res, next) => {
  const token = getToken(req);
  if (!token) throw new ApiError(401, "Unauthorized");

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new ApiError(401, "Session expired or invalid. Please log in again.");
  }

  const user = await User.findById(decoded.id)
    .select("-password")
    .populate({ path: "role", populate: { path: "permissions" } })
    .populate("permissions")
    .populate("deniedPermissions");

  if (!user) throw new ApiError(401, "Unauthorized");

  req.user = user;
  next();
});

module.exports = authenticate;
