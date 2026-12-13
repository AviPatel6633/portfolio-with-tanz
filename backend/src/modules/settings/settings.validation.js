const { z, optionalUrl, optionalText } = require("../../utils/zod");
const { THEMES } = require("./settings.model");

const settingsSchema = z.object({
  activeTheme: z.enum(THEMES).optional(),
  siteTitle: optionalText(120),
  seoDescription: optionalText(300),
  ogImage: optionalUrl,
  favicon: optionalUrl,
  sections: z
    .object({
      about: z.boolean().optional(),
      skills: z.boolean().optional(),
      experience: z.boolean().optional(),
      projects: z.boolean().optional(),
      contact: z.boolean().optional(),
    })
    .optional(),
  showAdminLink: z.boolean().optional(),
  allowThemePreview: z.boolean().optional(),
  footerText: optionalText(300),
});

module.exports = { settingsSchema };
