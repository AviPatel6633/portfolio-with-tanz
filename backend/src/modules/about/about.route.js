const About = require("./about.model");
const { aboutSchema } = require("./about.validation");
const { createCrudRouter } = require("../../utils/crud");

module.exports = createCrudRouter({
  Model: About,
  schema: aboutSchema,
  sort: { createdAt: 1 },
  label: "About record",
});
