const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const ApiError = require("../utils/ApiError");

router.use("/auth", require("../modules/auth/auth.route"));
router.use("/user", require("../modules/user/user.route"));
router.use("/roles", require("../modules/role/role.route"));
router.use("/permissions", require("../modules/permission/permission.route"));
router.use("/projects", require("../modules/project/project.route"));
router.use("/skills", require("../modules/skill/skill.route"));
router.use("/experiences", require("../modules/experience/experience.route"));
router.use("/about", require("../modules/about/about.route"));
router.use("/messages", require("../modules/message/message.route"));
router.use("/settings", require("../modules/settings/settings.route"));
router.use("/uploads", require("../modules/upload/upload.route"));

// Health check for uptime monitors and hosting platforms.
router.get("/health", (req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ success: dbUp, status: dbUp ? "ok" : "db_unavailable" });
});

// Debug routes: development only.
if (process.env.NODE_ENV !== "production") {
  router.get("/success", (req, res) => res.json({ success: true, message: "API working" }));
  router.get("/error", (req, res, next) => next(new ApiError(400, "This is a custom error")));
  router.get("/server-error", () => {
    throw new Error("Unexpected server crash");
  });
}

module.exports = router;
