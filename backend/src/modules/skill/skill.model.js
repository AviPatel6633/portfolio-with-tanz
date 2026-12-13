const mongoose = require("mongoose");

const SKILL_CATEGORIES = ["Frontend", "Backend", "Database", "Tools", "Design", "Soft Skills", "Other"];

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    icon: { type: String },
    category: { type: String, enum: SKILL_CATEGORIES, default: "Other" },
    proficiency: { type: Number, min: 1, max: 100 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Skill", skillSchema);
module.exports.SKILL_CATEGORIES = SKILL_CATEGORIES;
