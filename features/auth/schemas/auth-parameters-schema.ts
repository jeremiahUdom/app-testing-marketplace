import { z } from "zod";

export const confirmationSchema = z.object({
  token_hash: z.string().min(1, "Token is required"),
  type: z.literal("recovery"),
});

export type ConfirmationInput = z.infer<typeof confirmationSchema>;