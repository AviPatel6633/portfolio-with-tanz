const { z, optionalText } = require("../../utils/zod");
const { SKILL_CATEGORIES } = require("./skill.model");

const skillSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  icon: optionalText(200),
  category: z.enum(SKILL_CATEGORIES).default("Other"),
  proficiency: z.coerce.number().int().min(1).max(100).optional(),
  order: z.coerce.number().int().min(0).max(10000).optional(),
});

module.exports = { skillSchema };
