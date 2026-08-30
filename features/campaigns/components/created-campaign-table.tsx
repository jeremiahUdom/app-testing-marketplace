import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Actions from '@/features/campaigns/components/actions'
import CampaignInfo from '@/features/campaigns/components/campaign-info'
import { CreatedCampaign } from "../types/campaign"
import { STATUS_CONFIG } from "../lib/constants/constants"
import EmptyState from "@/features/dashboard/components/empty-state"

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
        {
          campaigns.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">
                <CampaignInfo appIconUrl={item.appIconUrl} appName={item.appName} />
              </TableCell>
              <TableCell>
                <Badge variant={STATUS_CONFIG[item.status].variant}>
                  {STATUS_CONFIG[item.status].label}
                </Badge>
              </TableCell>
              <TableCell className='hidden lg:table-cell'>{item.needed}</TableCell>
              <TableCell className='hidden lg:table-cell'>{item.joined}</TableCell>
              <TableCell className='hidden lg:table-cell'>{item.reserved} cr</TableCell>
              <TableCell className='text-right'>
                <Actions />
              </TableCell>
            </TableRow>
          ))
        }
      </TableBody>
    </Table>
  )
}

export default CreatedCampaignTable