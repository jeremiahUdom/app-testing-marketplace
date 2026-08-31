import { CreditTransaction } from "@/generated/prisma/client";
import { ServerActionResponse } from "@/types/types";


export interface GetCreditBalanceResponse extends ServerActionResponse {
  data: number | null
}

export interface GetCreditHistoryResponse extends ServerActionResponse {
  data: CreditTransaction[]
}