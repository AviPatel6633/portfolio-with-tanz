const { z } = require("zod");

// Optional URL or site-relative path (e.g. "/uploads/x.png"); empty string allowed to clear a field.
const optionalUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((v) => v === "" || v.startsWith("/") || /^https?:\/\//i.test(v) || /^mailto:/i.test(v), {
    message: "Must be a URL starting with http(s):// or a path starting with /",
  })
  .optional();

const optionalText = (max = 500) => z.string().trim().max(max).optional();

module.exports = { z, optionalUrl, optionalText };
