const { z, optionalUrl, optionalText } = require("../../utils/zod");

const aboutSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  title: z.string().trim().min(1, "Title is required").max(150),
  bio: z.string().trim().min(1, "Bio is required").max(5000),
  avatar: optionalUrl,
  email: z.union([z.literal(""), z.string().trim().email()]).optional(),
  phone: optionalText(40),
  location: optionalText(150),
  resumeLink: optionalUrl,
  availableForWork: z.boolean().optional(),
  socialLinks: z
    .object({
      github: optionalUrl,
      linkedin: optionalUrl,
      twitter: optionalUrl,
      website: optionalUrl,
    })
    .optional(),
});

module.exports = { aboutSchema };
