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

const CreatedCampaignTableSkeleton = () => {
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
        <TableRow>
          <TableCell className="font-medium">
            <CampaignInfoSkeleton />
          </TableCell>
          <TableCell>
            <Skeleton className="h-6 w-16 rounded-full" />
          </TableCell>
          <TableCell className="hidden lg:table-cell">
            <Skeleton className="h-4 w-8" />
          </TableCell>
          <TableCell className="hidden lg:table-cell">
            <Skeleton className="h-4 w-8" />
          </TableCell>
          <TableCell className="hidden lg:table-cell">
            <Skeleton className="h-4 w-8" />
          </TableCell>
          <TableCell className="text-right">
            <Skeleton className="ml-auto size-8 rounded-md" />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

export default CreatedCampaignTableSkeleton