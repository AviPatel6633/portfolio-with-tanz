const Project = require("./project.model");
const { projectSchema } = require("./project.validation");
const { createCrudRouter } = require("../../utils/crud");

module.exports = createCrudRouter({
  Model: Project,
  schema: projectSchema,
  sort: { featured: -1, order: 1, createdAt: -1 },
  label: "Project",
});
