const mongoose = require("mongoose");

const THEMES = ["brutalist", "glass", "cyberpunk", "bento"];

const settingsSchema = new mongoose.Schema(
  {
    // Singleton key: there is only ever one settings document.
    key: { type: String, default: "site", unique: true },
    activeTheme: { type: String, enum: THEMES, default: "brutalist" },
    siteTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    ogImage: { type: String, default: "" },
    favicon: { type: String, default: "" },
    sections: {
      about: { type: Boolean, default: true },
      skills: { type: Boolean, default: true },
      experience: { type: Boolean, default: true },
      projects: { type: Boolean, default: true },
      contact: { type: Boolean, default: true },
    },
    showAdminLink: { type: Boolean, default: false },
    allowThemePreview: { type: Boolean, default: true },
    footerText: { type: String, default: "" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Settings", settingsSchema);
module.exports.THEMES = THEMES;
