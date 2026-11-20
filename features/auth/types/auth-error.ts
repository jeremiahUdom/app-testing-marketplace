export type AuthErrorCode =
  | "link_expired"
  | "link_invalid_or_used"
  | "verification_rate_limited"
  | "verification_unavailable"
  | "verification_failed"
  | "oauth_failed"
