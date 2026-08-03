import AppLogo from '@/components/ui/AppLogo'
import { X } from 'lucide-react'
import React from 'react'
import SidebarLinks from './SidebarLinks'
import UserPreview from '../UserPreview'

type Props = {
  isOpen: boolean
  setOpen: (open: boolean) => void
  userId: string
  userName: string
  userImage: string | null
}

const MobileDrawer = ({ isOpen, setOpen, userId, userName, userImage }: Props) => {
  return (
    <div
      className={`fixed inset-0 z-50 md:hidden ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0"
        }`}
      />

      {/* Drawer */}
      <div
        className={`absolute left-0 top-0 h-full w-72 bg-card
          transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <AppLogo />
            <span className="text-xl font-bold text-foreground">Testas</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-md hover:bg-surface text-foreground"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <SidebarLinks />

        <UserPreview userId={userId} userImage={userImage} userName={userName} />
      </div>
    </div>
  )
}

export default MobileDrawer