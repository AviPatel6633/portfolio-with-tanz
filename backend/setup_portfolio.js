const fs = require('fs');
const path = require('path');

const modulesDir = path.join(__dirname, 'src', 'modules');

const resources = [
  {
    name: 'project',
    schema: `
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String },
    liveLink: { type: String },
    repoLink: { type: String },
    technologies: [{ type: String }]
    `
  },
  {
    name: 'skill',
    schema: `
    name: { type: String, required: true },
    icon: { type: String },
    category: { type: String, enum: ['Frontend', 'Backend', 'Database', 'Tools', 'Other'], default: 'Other' },
    proficiency: { type: Number, min: 1, max: 100 }
    `
  },
  {
    name: 'experience',
    schema: `
    company: { type: String, required: true },
    role: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    current: { type: Boolean, default: false },
    description: { type: String }
    `
  },
  {
    name: 'about',
    schema: `
    name: { type: String, required: true },
    title: { type: String, required: true },
    bio: { type: String, required: true },
    email: { type: String },
    resumeLink: { type: String },
    socialLinks: {
      github: { type: String },
      linkedin: { type: String },
      twitter: { type: String }
    }
    `
  }
];

resources.forEach(res => {
  const dir = path.join(modulesDir, res.name);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const capitalized = res.name.charAt(0).toUpperCase() + res.name.slice(1);

  // Model
  const modelContent = `const mongoose = require("mongoose");

const ${res.name}Schema = new mongoose.Schema(
  {
${res.schema}
  },
  { timestamps: true }
);

module.exports = mongoose.model("${capitalized}", ${res.name}Schema);
`;
  fs.writeFileSync(path.join(dir, `${res.name}.model.js`), modelContent);

  // Service
  const serviceContent = `const ${capitalized} = require("./${res.name}.model");

const getAll = async () => {
  return await ${capitalized}.find();
};

const getById = async (id) => {
  return await ${capitalized}.findById(id);
};

const create = async (data) => {
  return await ${capitalized}.create(data);
};

const update = async (id, data) => {
  return await ${capitalized}.findByIdAndUpdate(id, data, { new: true });
};

const remove = async (id) => {
  return await ${capitalized}.findByIdAndDelete(id);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
`;
  fs.writeFileSync(path.join(dir, `${res.name}.service.js`), serviceContent);

  // Controller
  const controllerContent = `const asyncHandler = require("../../utils/asyncHandler");
const service = require("./${res.name}.service");
const ApiResponse = require("../../utils/ApiResponse");

const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAll();
  res.status(200).json(new ApiResponse(200, "Fetched successfully", data));
});

const getById = asyncHandler(async (req, res) => {
  const data = await service.getById(req.params.id);
  res.status(200).json(new ApiResponse(200, "Fetched successfully", data));
});

const create = asyncHandler(async (req, res) => {
  const data = await service.create(req.body);
  res.status(201).json(new ApiResponse(201, "Created successfully", data));
});

const update = asyncHandler(async (req, res) => {
  const data = await service.update(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, "Updated successfully", data));
});

const remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.id);
  res.status(200).json(new ApiResponse(200, "Deleted successfully", null));
});

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
`;
  fs.writeFileSync(path.join(dir, `${res.name}.controller.js`), controllerContent);

  // Route
  const routeContent = `const express = require('express');
const router = express.Router();
const controller = require('./${res.name}.controller');
const authenticate = require("../../middlewares/auth.middleware");

// Public routes
router.get('/', controller.getAll);
router.get('/:id', controller.getById);

// Protected routes (admin only ideally)
router.post('/', authenticate, controller.create);
router.put('/:id', authenticate, controller.update);
router.delete('/:id', authenticate, controller.remove);

module.exports = router;
`;
  fs.writeFileSync(path.join(dir, `${res.name}.route.js`), routeContent);

  console.log(`Generated module: ${res.name}`);
});
