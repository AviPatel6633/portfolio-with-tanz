const Experience = require("./experience.model");
const { experienceSchema } = require("./experience.validation");
const { createCrudRouter } = require("../../utils/crud");

module.exports = createCrudRouter({
  Model: Experience,
  schema: experienceSchema,
  sort: { current: -1, startDate: -1, order: 1 },
  label: "Experience",
});
