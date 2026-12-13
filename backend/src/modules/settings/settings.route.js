const express = require("express");
const router = express.Router();
const Settings = require("./settings.model");
const { settingsSchema } = require("./settings.validation");
const authenticate = require("../../middlewares/auth.middleware");
const { requireAdmin } = require("../../middlewares/authorize.middleware");
const validate = require("../../middlewares/validate.middleware");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/ApiResponse");

const getOrCreate = () =>
  Settings.findOneAndUpdate({ key: "site" }, { $setOnInsert: { key: "site" } }, { upsert: true, new: true });

// Flattens { sections: { about: true } } into { "sections.about": true } so partial updates don't wipe siblings.
const flatten = (obj, prefix = "") =>
  Object.entries(obj).reduce((acc, [k, v]) => {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) Object.assign(acc, flatten(v, path));
    else if (v !== undefined) acc[path] = v;
    return acc;
  }, {});

router.get(
  "/",
  asyncHandler(async (req, res) => {
    res.json(new ApiResponse(200, "OK", await getOrCreate()));
  }),
);

router.put(
  "/",
  authenticate,
  requireAdmin,
  validate(settingsSchema),
  asyncHandler(async (req, res) => {
    await getOrCreate();
    const data = await Settings.findOneAndUpdate(
      { key: "site" },
      { $set: flatten(req.body) },
      { new: true, runValidators: true },
    );
    res.json(new ApiResponse(200, "Settings saved", data));
  }),
);

module.exports = router;
