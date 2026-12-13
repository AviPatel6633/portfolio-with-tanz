/**
 * Fills an empty install with neutral demo content so a new client sees a complete site.
 * Usage: npm run seed:demo          (only seeds empty collections)
 *        npm run seed:demo -- --force   (wipes About/Skills/Experience/Projects first)
 */
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
const mongoose = require("mongoose");
const About = require("../src/modules/about/about.model");
const Skill = require("../src/modules/skill/skill.model");
const Experience = require("../src/modules/experience/experience.model");
const Project = require("../src/modules/project/project.model");

const force = process.argv.includes("--force");

const demo = {
  about: {
    name: "Alex Morgan",
    title: "Full Stack Developer",
    bio: "I design and build fast, accessible web applications with React and Node.js. I enjoy turning complex problems into simple, beautiful products.",
    email: "hello@example.com",
    location: "Remote",
    availableForWork: true,
    socialLinks: { github: "https://github.com", linkedin: "https://linkedin.com" },
  },
  skills: [
    { name: "React", category: "Frontend", proficiency: 90 },
    { name: "TypeScript", category: "Frontend", proficiency: 80 },
    { name: "Tailwind CSS", category: "Frontend", proficiency: 85 },
    { name: "Node.js", category: "Backend", proficiency: 85 },
    { name: "Express", category: "Backend", proficiency: 80 },
    { name: "MongoDB", category: "Database", proficiency: 80 },
    { name: "PostgreSQL", category: "Database", proficiency: 70 },
    { name: "Git", category: "Tools", proficiency: 90 },
    { name: "Figma", category: "Design", proficiency: 65 },
  ],
  experiences: [
    {
      company: "Acme Studio",
      role: "Full Stack Developer",
      startDate: new Date("2023-01-01"),
      current: true,
      description: "Building client web apps end to end: React frontends, Node.js APIs and cloud deployments.",
    },
    {
      company: "Bright Labs",
      role: "Frontend Intern",
      startDate: new Date("2022-05-01"),
      endDate: new Date("2022-12-31"),
      description: "Built reusable UI components and improved page load times by 40%.",
    },
  ],
  projects: [
    {
      title: "Task Management App",
      description: "A collaborative Kanban board with real-time updates, drag and drop, and team workspaces.",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
      featured: true,
      liveLink: "https://example.com",
      repoLink: "https://github.com",
    },
    {
      title: "E-commerce Storefront",
      description: "A headless storefront with cart, checkout and an admin dashboard for products and orders.",
      technologies: ["Next.js", "Stripe", "Tailwind CSS"],
    },
    {
      title: "Weather Dashboard",
      description: "A responsive dashboard showing forecasts, maps and alerts using public weather APIs.",
      technologies: ["React", "Chart.js", "REST APIs"],
    },
  ],
};

const seedIfEmpty = async (Model, data, label) => {
  if (force) await Model.deleteMany();
  if ((await Model.estimatedDocumentCount()) > 0) return console.log(`- ${label}: already has data, skipped`);
  await (Array.isArray(data) ? Model.insertMany(data) : Model.create(data));
  console.log(`+ ${label}: seeded`);
};

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await seedIfEmpty(About, demo.about, "About");
    await seedIfEmpty(Skill, demo.skills, "Skills");
    await seedIfEmpty(Experience, demo.experiences, "Experience");
    await seedIfEmpty(Project, demo.projects, "Projects");
    console.log("Done.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
