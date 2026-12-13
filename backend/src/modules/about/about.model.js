const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    bio: { type: String, required: true },
    avatar: { type: String },
    email: { type: String },
    phone: { type: String },
    location: { type: String },
    resumeLink: { type: String },
    availableForWork: { type: Boolean, default: true },
    socialLinks: {
      github: { type: String },
      linkedin: { type: String },
      twitter: { type: String },
      website: { type: String },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("About", aboutSchema);
