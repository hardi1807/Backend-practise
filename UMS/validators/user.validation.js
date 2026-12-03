import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(50),

  email: z.string()
    .trim()
    .email("Invalid email")
    .toLowerCase(),

  password: z.string()
    .min(8, "Password must be at least 8 characters"),

  phone: z.string().trim().optional(),

  address: z.string().trim().max(200).optional()
}).strict();

export const updateUserSchema = z.object({
  name: z.string().trim().min(2).max(50).optional(),
  email: z.string().trim().email().toLowerCase().optional(),
  phone: z.string().trim().optional(),
  address: z.string().trim().max(200).optional()
})
.strict()
.refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field is required" }
);

export const userIdSchema = z.object({
  id: z.string().regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid MongoDB ID"
  )
});