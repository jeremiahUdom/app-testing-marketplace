import { Filter } from "../../types/campaign"

export const isFilter = (value: string | undefined): value is Filter => {
  return (
    value === "all" ||
    value === "active" ||
    value === "completed" ||
    value === "cancelled"
  )
}