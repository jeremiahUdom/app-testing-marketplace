import { TabsTrigger } from "@/components/ui/tabs"
import { CreatedCampaignTabItem } from "../../../types/campaign"

export function CreatedCampaignTab({
  tab,
}: {
  tab: CreatedCampaignTabItem
}) {
  return (
    <TabsTrigger
      value={tab.value}
      className="shrink-0 gap-2 px-3 text-sm font-medium sm:px-4"
    >
      <span>{tab.label}</span>

      {tab.count !== undefined && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-card px-1.5 text-xs font-medium">
          {tab.count}
        </span>
      )}
    </TabsTrigger>
  )
}