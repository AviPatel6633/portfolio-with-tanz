require("dotenv").config({ path: __dirname + "/.env" });
const mongoose = require("mongoose");
const About = require("./src/modules/about/about.model");

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB!");

    const exists = await About.findOne();
    if (!exists) {
      await About.create({
        name: "Tanz",
        title: "Full Stack Developer",
        bio: "I build modern web applications using Node.js and React.",
        email: "contact@example.com",
        socialLinks: {
          github: "https://github.com",
          linkedin: "https://linkedin.com",
          twitter: "https://twitter.com"
        }
      });
      console.log("Seed data created!");
    } else {
      console.log("Data already exists.");
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
