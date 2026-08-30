import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import CampaignInfo from '@/features/campaigns/components/campaign-info'
import { JoinedCampaign } from "../types/campaign"
import EmptyState from "@/features/dashboard/components/empty-state"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { STATUS_CONFIG } from "../lib/constants/constants"
import { getTestingProgress } from "../lib/helpers/getTestingProgress"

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
        {
          campaigns.map((item) => {
            const progress = getTestingProgress(item.joinedAt, item.testDeadline)

            return (
              <TableRow key={item.id}>
                <TableCell className="font-medium">
                  <CampaignInfo 
                    appIconUrl={item.appIconUrl} 
                    appName={item.appName} 
                    progress={progress}
                    status={item.participantStatus}
                  />
                </TableCell>
                <TableCell className="text-center hidden lg:table-cell">
                  <Badge variant={STATUS_CONFIG[item.status].variant}>
                    {STATUS_CONFIG[item.status].label}
                  </Badge>
                </TableCell>
                <TableCell className='text-right'>
                  <Link href="/" className="hover:text-primary transition-all">
                    <ChevronRight className="size-6" />
                  </Link>
                </TableCell>
              </TableRow>
            )
          })
        }
      </TableBody>
    </Table>
  )
}

export default JoinedCampaignTable