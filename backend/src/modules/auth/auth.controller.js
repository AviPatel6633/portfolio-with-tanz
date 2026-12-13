const authService = require("./auth.service");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/ApiResponse");
const { authCookieOptions, AUTH_COOKIE_MAX_AGE } = require("../../utils/cookies");

const setupStatus = asyncHandler(async (req, res) => {
  const needsSetup = await authService.isFirstRun();
  res.json(new ApiResponse(200, "OK", { needsSetup }));
});

const register = asyncHandler(async (req, res) => {
  const user = await authService.register(req.body);
  res.status(201).json(new ApiResponse(201, "Account created", user));
});

const login = asyncHandler(async (req, res) => {
  const { token, user } = await authService.login(req.body.email, req.body.password);
  res.cookie("token", token, { ...authCookieOptions(), maxAge: AUTH_COOKIE_MAX_AGE });
  res.json({ success: true, message: "Logged in", user });
});

const me = asyncHandler(async (req, res) => {
  res.json(new ApiResponse(200, "OK", authService.toPublicUser(req.user)));
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", authCookieOptions());
  res.json({ success: true, message: "Logged out successfully" });
});

const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  await authService.updatePassword(req.user._id, currentPassword, newPassword);
  res.json({ success: true, message: "Password updated successfully" });
});

module.exports = { setupStatus, register, login, me, logout, updatePassword };
