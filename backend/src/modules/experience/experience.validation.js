const { z, optionalText } = require("../../utils/zod");

const optionalDate = z.preprocess(
  (v) => (v === "" || v === null ? undefined : v),
  z.coerce.date().optional(),
);

const experienceSchema = z
  .object({
    company: z.string().trim().min(1, "Company is required").max(150),
    role: z.string().trim().min(1, "Role is required").max(150),
    location: optionalText(150),
    startDate: z.coerce.date({ message: "Start date is required" }),
    endDate: optionalDate,
    current: z.boolean().optional(),
    description: optionalText(5000),
    order: z.coerce.number().int().min(0).max(10000).optional(),
  });

module.exports = { experienceSchema };
