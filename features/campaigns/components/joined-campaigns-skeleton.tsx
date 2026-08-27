import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import CampaignInfoSkeleton from "./campaign-info-skeleton"
import { Skeleton } from "@/components/ui/skeleton"

const JoinedCampaignTableSkeleton = () => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Campaign</TableHead>
          <TableHead className="text-center">Status</TableHead>
          <TableHead className="text-right w-[1%]">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">
            <CampaignInfoSkeleton />
          </TableCell>
          <TableCell className="text-center">
            <Skeleton className="h-6 w-16 rounded-full" />
          </TableCell>
          <TableCell className="text-right">
            <Skeleton className="ml-auto size-8 rounded-md" />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

export default JoinedCampaignTableSkeleton