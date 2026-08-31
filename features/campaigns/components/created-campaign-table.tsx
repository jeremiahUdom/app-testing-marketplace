import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CreatedCampaign } from "../types/campaign"
import EmptyState from "@/features/dashboard/components/empty-state"
import CreatedCampaignItems from "./created-campaign-items"

type Props = {
  campaigns: CreatedCampaign[]
}

const CreatedCampaignTable = ({campaigns = []}: Props) => {
  if (campaigns.length === 0) {
    return (
      <div className="flex-1 py-4 lg:py-0 flex items-center">
        <EmptyState
          title="No campaigns found"
          description="We couldn't find any campaigns matching your current filter. Try another filter or create a new campaign to get started."
          path="/campaigns/create"
          action="Create Campaign"
        />
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Campaign</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className='hidden lg:table-cell'>Needed</TableHead>
          <TableHead className='hidden lg:table-cell'>Joined</TableHead>
          <TableHead className='hidden lg:table-cell'>Reserved</TableHead>
          <TableHead className="text-right w-[1%]">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <CreatedCampaignItems 
          campaigns={campaigns}
        />
      </TableBody>
    </Table>
  )
}

export default CreatedCampaignTable