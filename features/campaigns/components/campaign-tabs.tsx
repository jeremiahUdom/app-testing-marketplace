"use client"
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import React from 'react'
import Filters from './filters'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const CampaignTabs = ({
  children,
  defaultTab,
  currentTab,
}: {
  children: React.ReactNode
  defaultTab: "created" | "joined",
  currentTab: "created" | "joined",
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleTabChange = (tab: string) => {
    const params = new URLSearchParams(searchParams.toString())

    params.set("tab", tab)

    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <Tabs defaultValue={defaultTab} value={currentTab} onValueChange={handleTabChange} className="w-full flex flex-1 gap-4 lg:gap-8 min-h-0">
      <div className='flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center'>
        <TabsList>
          <TabsTrigger value="created">Created</TabsTrigger>
          <TabsTrigger value="joined">Joined</TabsTrigger>
        </TabsList>
        <Filters />
      </div>

      {children}
    </Tabs>
  )
}

export default CampaignTabs