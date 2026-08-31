import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { JoinedCampaign } from "../types/campaign"
import EmptyState from "@/features/dashboard/components/empty-state"
import JoinedCampaignItems from "./joined-campaign-items"

type Props = {
  campaigns: JoinedCampaign[]
}

const JoinedCampaignTable = ({campaigns = []}: Props) => {
  if (campaigns.length === 0){
    return (
      <div className="flex-1 py-4 lg:py-0 flex item-center">
        <EmptyState
          title="No campaigns found"
          description="We couldn't find any joined campaigns matching your current filter. Try another filter or browse campaigns to join one."
          path="/campaigns"
          action="Browse Campaigns"
        />
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Campaign</TableHead>
          <TableHead className="text-center hidden lg:table-cell">Status</TableHead>
          <TableHead className="text-right w-[1%]"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <JoinedCampaignItems 
          campaigns={campaigns}
        />
      </TableBody>
    </Table>
  )
}

export default JoinedCampaignTable