/**
 * Creates an admin account, or resets the password of an existing one.
 * Usage: npm run make-admin -- <email> <password> [name]
 */
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/modules/user/user.model");
const { getAdminRole } = require("../src/modules/auth/auth.service");

(async () => {
  const [email, password, name = "Admin"] = process.argv.slice(2);
  if (!email || !password || password.length < 8) {
    console.error("Usage: npm run make-admin -- <email> <password (8+ chars)> [name]");
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const role = await getAdminRole();
    const hash = await bcrypt.hash(password, 12);
    const normalized = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalized });
    if (existing) {
      existing.password = hash;
      existing.role = role._id;
      await existing.save();
      console.log(`Updated ${normalized}: password reset, admin role granted.`);
    } else {
      const userName = normalized.split("@")[0].replace(/[^a-z0-9_]/gi, "") || "admin";
      await User.create({ name, userName, email: normalized, password: hash, role: role._id });
      console.log(`Created admin ${normalized}.`);
    }
    process.exit(0);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
})();
