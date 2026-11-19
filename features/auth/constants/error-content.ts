import type { AuthErrorCode } from "../types/auth-error"

export type ErrorContent = {
  title: string
  message: string
}

export const errorContent = {
  missing_parameters: {
    title: "Confirmation link incomplete",
    message: "This confirmation link is incomplete. Please request a new one.",
  },
  unsupported_type: {
    title: "Unsupported confirmation link",
    message: "This confirmation link is not supported.",
  },
  link_expired: {
    title: "Link expired",
    message: "This link has expired. Please request a new one.",
  },
  link_invalid_or_used: {
    title: "Link unavailable",
    message: "This link is invalid or has already been used.",
  },
  verification_rate_limited: {
    title: "Too many attempts",
    message: "Too many verification attempts. Please wait a few minutes and try again.",
  },
  verification_unavailable: {
    title: "Verification unavailable",
    message: "We can't verify this link right now. Please try again later.",
  },
  verification_failed: {
    title: "Verification failed",
    message: "We couldn't verify this link. Please try again.",
  },
  oauth_failed: {
    title: "Google sign-in failed",
    message: "We couldn't complete your Google sign-in. Please try again.",
  },
  unexpected_error: {
    title: "Authentication error",
    message: "Something went wrong while verifying your link. Please try again later.",
  },
} satisfies Record<AuthErrorCode, ErrorContent>

export const genericError = {
  title: "Authentication error",
  message: "We couldn't verify this authentication link. Please try again or request a new one.",
}