require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const About = require("../src/modules/about/about.model");
const Skill = require("../src/modules/skill/skill.model");
const Experience = require("../src/modules/experience/experience.model");
const Project = require("../src/modules/project/project.model");

const seedResume = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB!");

    // Clear existing data
    await About.deleteMany();
    await Skill.deleteMany();
    await Experience.deleteMany();
    await Project.deleteMany();

    // 1. About
    await About.create({
      name: "Avi Patel",
      title: "Web Developer",
      bio: "A results-oriented Web Developer with 2+ years of professional experience in building responsive and scalable web applications. Strong expertise in frontend development using React and Next.js, complemented by hands-on experience in Node.js and MongoDB. Skilled in API integration, performance optimization, and developing efficient, maintainable solutions.",
      email: "avipatel1402@gmail.com",
      resumeLink: "/pdfs/Avi Patel Resume.pdf",
      socialLinks: {
        github: "https://github.com/AviPatel6633",
        linkedin: "https://www.linkedin.com/in/avi-patel-692115218",
        twitter: ""
      }
    });

    // 2. Skills
    const skills = [
      { name: "React.js", category: "Frontend", proficiency: 90 },
      { name: "Next.js", category: "Frontend", proficiency: 85 },
      { name: "JavaScript (ES6+)", category: "Frontend", proficiency: 90 },
      { name: "TypeScript", category: "Frontend", proficiency: 80 },
      { name: "HTML5/CSS3", category: "Frontend", proficiency: 95 },
      { name: "Node.js", category: "Backend", proficiency: 85 },
      { name: "Express.js", category: "Backend", proficiency: 85 },
      { name: "PHP", category: "Backend", proficiency: 75 },
      { name: "MongoDB", category: "Database", proficiency: 85 },
      { name: "MySQL", category: "Database", proficiency: 80 },
      { name: "Git & GitHub", category: "Tools", proficiency: 90 }
    ];
    await Skill.insertMany(skills);

    // 3. Experiences
    const experiences = [
      {
        company: "NSEG Pvt Ltd - Ahmedabad",
        role: "Web Developer",
        startDate: new Date("2023-10-01"),
        current: true,
        description: "Integrated and managed RESTful APIs across multiple web applications built with Next.js, React.js, AngularJS, and PHP. Developed and optimized high-performance, responsive websites by implementing advanced techniques such as lazy loading, image compression, code splitting, and efficient state management."
      },
      {
        company: "TATVASOFT - Ahmedabad",
        role: "Trainee Web Developer",
        startDate: new Date("2023-07-01"),
        endDate: new Date("2023-09-30"),
        current: false,
        description: "Developed static and dynamic websites using HTML, CSS, JavaScript, and PHP. Created a project with forms for data collection, featuring CRUD functionality for record management."
      },
      {
        company: "TATVASOFT - Ahmedabad",
        role: "Internship",
        startDate: new Date("2023-05-01"),
        endDate: new Date("2023-06-30"),
        current: false,
        description: "Developed and deployed a Book Store Web Application using React.js, Material UI, and Axios, delivering a responsive, interactive user experience."
      }
    ];
    await Experience.insertMany(experiences);

    // 4. Projects
    const projects = [
      {
        title: "Solar Panel STC Management Platform",
        description: "Developed a React.js-based STC claim management platform for the Australian solar industry with secure authentication and role-based access control (RBAC). Integrated RESTful APIs and Context API state management.",
        technologies: ["React.js", "Context API", "REST APIs", "Zod", "Tailwind CSS"]
      },
      {
        title: "Full-Stack Secure Snippet Vault",
        description: "Developed a secure full-stack vault application using React.js, Tailwind CSS, Node.js, and MongoDB to help developers manage code snippets, AI prompts, and resources. Implemented JWT-based auth and file uploads using Multer.",
        technologies: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"]
      },
      {
        title: "Full-Stack Blog Management Platform",
        description: "Built a full-stack blog management platform using Next.js with secure JWT auth and Role-Based Access Control (RBAC). Built an admin dashboard to manage blog posts and users.",
        technologies: ["Next.js", "JWT", "Node.js", "MongoDB"]
      },
      {
        title: "Node.js Scalable Backend Boilerplate",
        description: "Designed and developed a production-ready backend boilerplate using Node.js and Express.js with modular architecture. Implemented JWT, secure hashing, Zod validation, and Winston logging.",
        technologies: ["Node.js", "Express.js", "MongoDB", "Zod"]
      }
    ];
    await Project.insertMany(projects);

    console.log("Resume data successfully seeded into database!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedResume();
