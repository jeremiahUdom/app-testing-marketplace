import type { AuthErrorCode } from "@/features/auth/types/auth-error"

export const getErrorCode = (errorCode?: string): AuthErrorCode => {
  switch (errorCode) {
    case "otp_expired":
    case "flow_state_expired":
      return "link_expired"
    case "flow_state_not_found":
      return "link_invalid_or_used"
    case "over_request_rate_limit":
      return "verification_rate_limited"
    case "otp_disabled":
    case "request_timeout":
    case "unexpected_failure":
      return "verification_unavailable"
    default:
      return "verification_failed"
  }
}
