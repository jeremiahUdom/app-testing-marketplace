import type { AuthErrorCode } from "../types/auth-error"

export type ErrorContent = {
  title: string
  message: string
}

export const errorContent = {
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
} satisfies Record<AuthErrorCode, ErrorContent>

export const genericError = {
  title: "Authentication error",
  message: "We couldn't verify this authentication link. Please try again or request a new one.",
}