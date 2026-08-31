import { TableCell, TableRow } from '@/components/ui/table'
import React from 'react'
import CampaignInfo from './campaign-info'
import { Badge } from '@/components/ui/badge'
import { STATUS_CONFIG } from '../lib/constants/constants'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getTestingProgress } from '../lib/helpers/getTestingProgress'
import { JoinedCampaign } from '../types/campaign'

const JoinedCampaignItem = ({
  item,
}:{
  item: JoinedCampaign,
}) => {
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
}

export default JoinedCampaignItem