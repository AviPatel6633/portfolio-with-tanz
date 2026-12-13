const ApiError = require("../utils/ApiError");
const { ADMIN } = require("../constants/roles");

const getPermissionSet = (user) => {
  const rolePermissions = user.role?.permissions?.map((p) => p.name) || [];
  const userPermissions = user.permissions?.map((p) => p.name) || [];
  const denied = user.deniedPermissions?.map((p) => p.name) || [];
  const set = new Set([...rolePermissions, ...userPermissions]);
  denied.forEach((p) => set.delete(p));
  return set;
};

const isAdmin = (user) => user?.role?.name === ADMIN;

/**
 * Allows the request when the user is an admin, or holds the given permission.
 * Must run after `authenticate`.
 */
const authorize = (requiredPermission) => (req, res, next) => {
  const user = req.user;
  if (!user) return next(new ApiError(401, "Unauthorized"));
  if (isAdmin(user) || getPermissionSet(user).has(requiredPermission)) return next();
  return next(new ApiError(403, "You don't have permission to perform this action"));
};

/** Admin-only guard. Must run after `authenticate`. */
const requireAdmin = (req, res, next) => {
  if (!req.user) return next(new ApiError(401, "Unauthorized"));
  if (!isAdmin(req.user)) return next(new ApiError(403, "Admin access required"));
  next();
};

module.exports = authorize;
module.exports.authorize = authorize;
module.exports.requireAdmin = requireAdmin;
module.exports.isAdmin = isAdmin;
