import { TableCell, TableRow } from '@/components/ui/table'
import React from 'react'
import CampaignInfo from './campaign-info'
import { Badge } from '@/components/ui/badge'
import Actions from './actions'
import { STATUS_CONFIG } from '../lib/constants/constants'
import { CreatedCampaign } from '../types/campaign'

const CreatedCampaignItem = ({
  item,
}:{
  item: CreatedCampaign,
}) => {
  return (
    <TableRow>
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
  )
}

export default CreatedCampaignItem