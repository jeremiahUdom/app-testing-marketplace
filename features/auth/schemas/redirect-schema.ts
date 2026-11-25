import { z } from "zod"

export const redirectSchema = z
  .string()
  .trim()
  .min(1)
  .refine(
    (value) => value.startsWith("/") && !value.startsWith("//"),
    "Invalid redirect destination."
  )
  .refine(
    (value) => !value.includes("\\"),
    "Invalid redirect destination."
  )