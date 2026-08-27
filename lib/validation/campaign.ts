import { object, string, url, coerce, array, cuid2 } from "zod"

export const createCampaignSchema = object({
  appName: string()
    .trim()
    .min(1, "App name is required")
    .max(100, "App name is too long"),

  googlePlayTestLink: url("Please enter a valid URL")
    .includes(
      "play.google.com",
      "Please enter a valid Google Play test link"
    ),

  description: string()
    .trim()
    .min(20, "Description should be at least 20 characters")
    .max(500, "Description should be 500 characters or less"),

  instructions: array(
    string()
    .trim()
    .min(5, "Instruction should be at least 5 characters")
    .max(200, "Instruction should be 250 characters or less")
  ).min(1, "Add at least one instruction"),

  testersNeeded: coerce
    .number()
    .int("Must be a whole number")
    .min(1, "At least 1 tester is required")
    .max(1000, "Too many testers"),
  
  appIconUrl: url("Please upload a valid app icon").optional(),

  testingPeriod: coerce
    .number()
    .int("Must be a whole number")
    .min(7, "Testing period must not be less than 7 days")
    .max(30, "Testing period must not be more than 30 days")
})