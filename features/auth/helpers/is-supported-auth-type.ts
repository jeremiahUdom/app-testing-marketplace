import { authDestinations, SupportedAuthType } from "@/app/auth/confirm/route";

export const isSupportedAuthType = (type: string): type is SupportedAuthType =>
  Object.prototype.hasOwnProperty.call(authDestinations, type)