import { object, string } from "zod";

export const campaignFeedbackSchema = object({
  feedback: string()
    .trim()
    .min(1, "Feedback cannot be empty.")
    .max(2000, "Feedback cannot exceed 2000 characters."),
});

export const campaignCompletionRejectionSchema = object({
  rejectionReason: string()
    .trim()
    .min(1, "A rejection reason is required.")
    .max(2000, "A rejection reason cannot exceed 2000 characters."),
})
