"use client"

import { TableCell, TableRow } from '@/components/ui/table'
import React from 'react'
import CampaignInfo from './campaign-info'
import { Badge } from '@/components/ui/badge'
import { STATUS_CONFIG } from '../lib/constants/constants'
import { CreatedCampaign } from '../types/campaign'
import { ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const CreatedCampaignItem = ({
  item,
}:{
  item: CreatedCampaign,
}) => {
  const router = useRouter()

  const onClick = (e: React.MouseEvent<HTMLTableRowElement, MouseEvent>) => {
    e.preventDefault()
    router.push(`/dashboard/campaigns/created/${item.id}`)
  }

  return (
    <TableRow onClick={onClick}>
      <TableCell className="font-medium">
        <CampaignInfo appIconUrl={item.appIconUrl} appName={item.appName} />
      </TableCell>
      <TableCell>
        <Badge variant={STATUS_CONFIG[item.status].variant}>
          {STATUS_CONFIG[item.status].label}
        </Badge>
      </TableCell>
      <TableCell className='hidden lg:table-cell'>{item.testersNeeded}</TableCell>
      <TableCell className='hidden lg:table-cell'>{item.testersJoined}</TableCell>
      <TableCell className='hidden lg:table-cell'>{item.creditsDeposited} cr</TableCell>
      <TableCell className='text-right'>
        <Link href={`/dashboard/campaigns/created/${item.id}`} className="hover:text-primary transition-all">
          <ChevronRight className="size-6" />
        </Link>
      </TableCell>
    </TableRow>
  )
}

export default CreatedCampaignItem