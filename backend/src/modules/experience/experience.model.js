const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {

    company: { type: String, required: true },
    role: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    current: { type: Boolean, default: false },
    description: { type: String }
    
  },
  { timestamps: true }
);

module.exports = mongoose.model("Experience", experienceSchema);
