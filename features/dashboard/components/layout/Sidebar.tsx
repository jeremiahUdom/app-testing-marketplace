"use client"
import AppLogo from '@/components/ui/AppLogo'
import UserPreview from '../UserPreview'
import SidebarLinks from './SidebarLinks'
import MobileTopBar from './MobileTopBar'
import { useState } from 'react'
import MobileDrawer from './MobileDrawer'
import SidebarContent from './SidebarContent'

interface Props {
  userName: string
  userId: string
  userImage: string | null
}

const Sidebar = ({userName, userId, userImage}: Props) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className='hidden md:fixed left-0 top-0 md:flex md:flex-col h-screen w-64 bg-card pt-10 pb-8 px-4'>
        <SidebarContent 
          userId={userId}
          userName={userName}
          userImage={userImage}
        />
      </div>

      <MobileTopBar 
        setOpen={setIsOpen}
      />

      <MobileDrawer 
        isOpen={isOpen}
        setOpen={setIsOpen}
        userId={userId}
        userName={userName}
        userImage={userImage}
      />
    </>
  )
}

export default Sidebar