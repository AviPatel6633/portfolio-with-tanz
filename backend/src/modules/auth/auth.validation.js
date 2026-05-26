const { z } = require("zod");

const registerSchema = z.object({
  name: z.string(),
  userName: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.string().optional(),
  permissions: z.array(z.string()).optional(),
  deniedPermissions: z.array(z.string()).optional(),
});

module.exports = {
  registerSchema,
};