const { z, optionalUrl } = require("../../utils/zod");

const projectSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(150),
  description: z.string().trim().min(1, "Description is required").max(5000),
  image: optionalUrl,
  liveLink: optionalUrl,
  repoLink: optionalUrl,
  technologies: z.array(z.string().trim().min(1).max(50)).max(30).default([]),
  featured: z.boolean().optional(),
  order: z.coerce.number().int().min(0).max(10000).optional(),
});

module.exports = { projectSchema };
