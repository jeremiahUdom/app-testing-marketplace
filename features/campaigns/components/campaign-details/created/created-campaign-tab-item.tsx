import { TabsTrigger } from "@/components/ui/tabs"
import { CreatedCampaignTabItem } from "../../../types/campaign"

export const CreatedCampaignTab = ({
  tab,
  count,
}: {
  tab: CreatedCampaignTabItem,
  count: number,
}) => {
  return (
    <TabsTrigger
      value={tab.value}
      className="shrink-0"
    >
      <span>{tab.label}</span>

      {count !== undefined && (
        <span
          className="
            flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium
            bg-card text-muted-foreground
            data-[state=active]:bg-violet-400/15
            data-[state=active]:text-violet-300
          "
        >
          {count}
        </span>
      )}
    </TabsTrigger>
  )
}