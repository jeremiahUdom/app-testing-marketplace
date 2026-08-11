"use client"
import React, { useEffect, useState } from 'react'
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
import { CreatedCampaign, Filter } from '../types/campaign'
import { getCreatedCampaigns } from '../actions/get'

type Props = {
  filter: Filter
}

const CreatedCampaignTable = ({filter}: Props) => {
  const [campaigns, setCampaigns] = useState<CreatedCampaign[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCampaigns = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await getCreatedCampaigns(filter)

        if (!response.success) {
          setError(response.message)
          setLoading(false)
          return
        }

        setCampaigns(response.data)
        setLoading(false)
      } catch (error) {
        console.error("Failed to load campaigns", error)
        setError("Failed to load campaigns")
        setLoading(false)
      }
    }

    fetchCampaigns()
  }, [filter])

  if (error) {
    return <p>{error}</p>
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
        <TableRow>
          <TableCell className="font-medium">
            <CampaignInfo />
          </TableCell>
          <TableCell>
            <Badge variant={"active"}>
              active
            </Badge>
          </TableCell>
          <TableCell className='hidden lg:table-cell'>12</TableCell>
          <TableCell className='hidden lg:table-cell'>0</TableCell>
          <TableCell className='hidden lg:table-cell'>36 cr</TableCell>
          <TableCell className='text-right'>
            <Actions />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

export default CreatedCampaignTable