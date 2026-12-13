const Skill = require("./skill.model");
const { skillSchema } = require("./skill.validation");
const { createCrudRouter } = require("../../utils/crud");

module.exports = createCrudRouter({
  Model: Skill,
  schema: skillSchema,
  sort: { order: 1, proficiency: -1, name: 1 },
  label: "Skill",
});
