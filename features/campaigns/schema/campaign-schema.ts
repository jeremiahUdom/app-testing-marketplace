import { z } from "zod";

const MAX_ICON_SIZE = 2 * 1024 * 1024; // 2 MB

const ALLOWED_ICON_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
];

const appIconSchema = z
  .custom<File | null>(
    (value) =>
      value === null ||
      (typeof File !== "undefined" && value instanceof File),
    "Invalid image file."
  )
  .refine(
    (file) => !file || file.size <= MAX_ICON_SIZE,
    "Image must not exceed 2 MB."
  )
  .refine(
    (file) => !file || ALLOWED_ICON_TYPES.includes(file.type),
    "Only PNG, JPEG, and WebP images are allowed."
  );

export const createCampaignSchema = z.object({
  appName: z
    .string()
    .trim()
    .min(1, "App name is required."),

  appIcon: appIconSchema,

  description: z
    .string()
    .trim()
    .min(1, "Description is required.")
    .max(500, "Description must not exceed 500 characters."),

  instructions: z
    .array(
      z.string().trim().min(1, "Instruction cannot be empty.")
    )
    .min(1, "At least one testing instruction is required."),

  testingLink: z
    .url("Enter a valid testing link.")
    .min(1, "Testing link is required.")
    .refine(
      (value) => {
        try {
          return new URL(value).protocol === "https:";
        } catch {
          return false;
        }
      },
      "Testing link must use HTTPS."
    ),

  contactEmail: z
    .email("Enter a valid email address.")
    .trim()
    .min(1, "Contact email is required."),
});

export type CreateCampaignInput = z.infer<
  typeof createCampaignSchema
>;