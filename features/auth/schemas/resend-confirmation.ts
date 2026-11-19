import { z } from "zod";

export const resendConfirmationSchema = z.object({
  email: z.email("Enter a valid email address").trim().toLowerCase(),
});

export type ResendConfirmationInput = z.infer<typeof resendConfirmationSchema>;
