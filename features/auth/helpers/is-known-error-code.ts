import { errorContent } from "../constants/error-content";
import type { AuthErrorCode } from "../types/auth-error";

export const isKnownErrorCode = (code: string): code is AuthErrorCode =>
  Object.prototype.hasOwnProperty.call(errorContent, code)