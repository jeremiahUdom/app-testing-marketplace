import { z } from "zod";

export const usernameValidator = z
  .string()
  .trim()
  .min(3, "Username must be at least 3 characters.")
  .max(20, "Username cannot exceed 20 characters.")
  .regex(
    /^[a-zA-Z0-9_]+$/,
    "Username can only contain letters, numbers, and underscores."
  )
  .refine(
    (value) => !value.startsWith("_") && !value.endsWith("_"),
    {
      message: "Username cannot start or end with an underscore.",
    }
  );