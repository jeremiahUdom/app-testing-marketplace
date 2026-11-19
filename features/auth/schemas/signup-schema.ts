
import { z } from "zod";

export const signupSchema = z.object({
  email: z.email("Enter a valid email address").trim().toLowerCase(),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-z]/, "Password must contain a lowercase letter")
    .regex(/[A-Z]/, "Password must contain an uppercase letter")
    .regex(/[0-9]/, "Password must contain a digit")
    .regex(/[^A-Za-z0-9]/, "Password must contain a symbol"),
})

export type SignupInput = z.infer<typeof signupSchema>;
