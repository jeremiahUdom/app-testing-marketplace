"use client"
import React, { useTransition } from 'react'
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const Filters = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const currentFilter = searchParams.get("filter") ?? "all"
  const [isPending, startTransition] = useTransition()

  const handleChange = (value: string[]) => {
    if (!value) return
    const params = new URLSearchParams(searchParams.toString())
    params.set("filter", value[0])
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`)
    })
  }

  return (
    <ToggleGroup disabled={isPending ? true : false} value={[currentFilter]} onValueChange={handleChange} variant={"outline"}>
      <ToggleGroupItem value="all">All</ToggleGroupItem>
      <ToggleGroupItem value="active">Active</ToggleGroupItem>
      <ToggleGroupItem value="completed">Completed</ToggleGroupItem>
      <ToggleGroupItem value="cancelled">Cancelled</ToggleGroupItem>
    </ToggleGroup>
  )
}

export default Filters