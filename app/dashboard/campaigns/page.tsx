import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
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
import CreatedCampaignTable from '@/features/campaigns/components/created-campaign-table'

const page = async () => {
  return (
    <div className='w-full min-h-0 flex flex-1 flex-col gap-6 px-6 pb-6'>
      <div>
        <h1 className='text-foreground font-bold text-2xl'>My Campaigns</h1>
        <p className='text-muted-foreground text-sm'>Campaigns you created and joined</p>
      </div>
      
      <Tabs defaultValue="created" className="w-full flex flex-1 gap-4 lg:gap-8 min-h-0">
        <div className='flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center'>
          <TabsList>
            <TabsTrigger value="created">Created</TabsTrigger>
            <TabsTrigger value="joined">Joined</TabsTrigger>
          </TabsList>

          <ToggleGroup multiple={false} defaultValue={["all"]} variant={"outline"}>
            <ToggleGroupItem value="all">All</ToggleGroupItem>
            <ToggleGroupItem value="active">Active</ToggleGroupItem>
            <ToggleGroupItem value="completed">Completed</ToggleGroupItem>
            <ToggleGroupItem value="cancelled">Cancelled</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <TabsContent value="created" className="flex-1 min-h-0 bg-card rounded-lg p-4 lg:p-6">
          <CreatedCampaignTable />
        </TabsContent>
        <TabsContent value="joined">Change your password here.</TabsContent>
      </Tabs>
    </div>
  )
}

export default page