const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {

    name: { type: String, required: true },
    icon: { type: String },
    category: { type: String, enum: ['Frontend', 'Backend', 'Database', 'Tools', 'Other'], default: 'Other' },
    proficiency: { type: Number, min: 1, max: 100 }
    
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
