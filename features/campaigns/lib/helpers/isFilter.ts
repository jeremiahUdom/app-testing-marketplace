import { CampaignFilter } from "../../types/campaign"

export const isFilter = (value: string | undefined): value is CampaignFilter => {
  return (
    value === "active" ||
    value === "history"
  )
}