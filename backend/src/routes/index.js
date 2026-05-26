const express = require("express");
const router = express.Router();
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

const authRoute = require("../modules/auth/auth.route");
const userRoutes = require("../modules/user/user.route");
const roleRoutes = require("../modules/role/role.route");
const permissionRoutes = require("../modules/permission/permission.route");
const projectRoutes = require("../modules/project/project.route");
const skillRoutes = require("../modules/skill/skill.route");
const experienceRoutes = require("../modules/experience/experience.route");
const aboutRoutes = require("../modules/about/about.route");
const messageRoutes = require("../modules/message/message.route");

router.use("/auth", authRoute);
router.use('/user', userRoutes);
router.use("/roles", roleRoutes);
router.use("/permissions", permissionRoutes);
router.use("/projects", projectRoutes);
router.use("/skills", skillRoutes);
router.use("/experiences", experienceRoutes);
router.use("/about", aboutRoutes);
router.use("/messages", messageRoutes);

// router.use("/", (req, res) => {
//   res.status(200).json(new ApiResponse(200, "API is running 🚀"));
// }); 

/*
Test API - success
*/
router.get("/success", (req, res) => {
  res.json({
    success: true,
    message: "API working"
  });
});

/*
Test API - custom error
*/
router.get("/error", (req, res, next) => {
  next(new ApiError(400, "This is a custom error"));
});

/*
Test API - server error
*/
router.get("/server-error", (req, res) => {
  throw new Error("Unexpected server crash");
});

/*
Test API - mongoose cast error simulation
*/
router.get("/cast-error", (req, res, next) => {
  const err = new Error("Invalid ID");
  err.name = "CastError";
  err.value = "abc123";
  next(err);
});

module.exports = router;