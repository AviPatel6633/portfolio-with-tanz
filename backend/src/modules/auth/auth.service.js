const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../user/user.model");
const Role = require("../role/role.model");
const ApiError = require("../../utils/ApiError");
const { ADMIN } = require("../../constants/roles");

const generateToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

const toPublicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  userName: user.userName,
  role: user.role?.name || null,
});

const getAdminRole = async () => {
  const existing = await Role.findOne({ name: ADMIN });
  if (existing) return existing;
  return Role.create({ name: ADMIN, permissions: [] });
};

const isFirstRun = async () => (await User.estimatedDocumentCount()) === 0;

/**
 * Creates a user. The very first user becomes the site admin.
 * Later users are created by an admin and also get the admin role
 * (single-owner product: every account can manage the site).
 */
const register = async ({ name, userName, email, password }) => {
  const adminRole = await getAdminRole();
  const user = await User.create({
    name,
    userName,
    email,
    password: await bcrypt.hash(password, 12),
    role: adminRole._id,
  });
  user.role = adminRole;
  return toPublicUser(user);
};

const login = async (email, password) => {
  const user = await User.findOne({ email }).populate("role");
  // Same error for unknown email and wrong password, so accounts can't be discovered.
  const isMatch = user ? await bcrypt.compare(password, user.password) : false;
  if (!isMatch) throw new ApiError(401, "Invalid email or password");

  return { user: toPublicUser(user), token: generateToken(user) };
};

const updatePassword = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) throw new ApiError(400, "Current password is incorrect");

  user.password = await bcrypt.hash(newPassword, 12);
  await user.save();
};

/**
 * Migration helper for installs created before roles were enforced:
 * if nobody has the admin role yet, and there is exactly one user, make them admin.
 */
const ensureOwnerIsAdmin = async () => {
  const adminRole = await getAdminRole();
  const adminCount = await User.countDocuments({ role: adminRole._id });
  if (adminCount > 0) return null;
  const users = await User.find().limit(2);
  if (users.length !== 1) return null;
  users[0].role = adminRole._id;
  await users[0].save();
  return users[0].email;
};

module.exports = {
  register,
  login,
  updatePassword,
  isFirstRun,
  toPublicUser,
  getAdminRole,
  ensureOwnerIsAdmin,
};
