const { z, optionalText } = require("../../utils/zod");

const messageSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  mobile: optionalText(30),
  address: optionalText(200),
  subject: optionalText(200),
  message: z.string().trim().min(5, "Message is too short").max(5000),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().optional(),
});

const readSchema = z.object({ isRead: z.boolean() });

module.exports = { messageSchema, readSchema };
