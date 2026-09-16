"use client"
import { TableCell, TableRow } from '@/components/ui/table'
import React from 'react'
import CampaignInfo from './campaign-info'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getTestingProgress } from '../lib/helpers/getTestingProgress'
import { JoinedCampaign } from '../types/campaign'
import { useRouter } from 'next/navigation'

const JoinedCampaignItem = ({
  item,
}:{
  item: JoinedCampaign,
}) => {
  const router = useRouter()
  const progress = getTestingProgress(item.joinedAt, item.testDeadline)

  const onClick = (e: React.MouseEvent<HTMLTableRowElement, MouseEvent>) => {
    e.preventDefault()
    router.push(`/dashboard/campaigns/joined/${item.id}`)
  }
  
  return (
    <TableRow key={item.id} onClick={onClick}>
      <TableCell className="font-medium">
        <CampaignInfo 
          appIconUrl={item.appIconUrl} 
          appName={item.appName} 
          progress={progress}
          status={item.participantStatus}
        />
      </TableCell>
      <TableCell className='text-right'>
        <Link href={`/dashboard/campaigns/joined/${item.id}`} className="hover:text-primary transition-all">
          <ChevronRight className="size-6" />
        </Link>
      </TableCell>
    </TableRow>
  )
}

export default JoinedCampaignItem