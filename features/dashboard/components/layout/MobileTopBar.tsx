import AppLogo from '@/components/ui/AppLogo'
import { Bell, Menu, Sidebar } from 'lucide-react'
import React, { Dispatch, SetStateAction } from 'react'

type Props = {
  setOpen: Dispatch<SetStateAction<boolean>>
}

const MobileTopBar = ({ setOpen }: Props) => {
  return (
    <div className="flex md:hidden items-center justify-between px-4 py-3 bg-background sticky top-0 z-40">
      <button
        onClick={() => setOpen(true)}
        className="p-2 rounded-md bg-surface hover:bg-surface text-foreground"
      >
        <Sidebar size={22} />
      </button>

      <button
        onClick={() => setOpen(true)}
        className="p-2 rounded-md bg-surface hover:bg-surface text-foreground"
      >
        <Bell size={22} />
      </button>
    </div>
  )
}

export default MobileTopBar