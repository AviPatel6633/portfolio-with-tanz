const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  userName: z.string().trim().min(3).max(50),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1, "Password is required"),
});

const updatePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, "Password must be at least 8 characters").max(128),
});

module.exports = { registerSchema, loginSchema, updatePasswordSchema };
