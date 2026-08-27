import Image from 'next/image'
import React from 'react'

const AppIcon = ({
  appIconUrl, 
  appName
}:{
  appIconUrl: string | null, 
  appName: string
}) => {
  return (
    <div>
      {
        appIconUrl
        ? (
          <Image
            src={appIconUrl}
            alt="App icon url"
            width={40}
            height={40}
            className='rounded-lg'
          />
        )
        : (
          <span
            className="size-10 shrink-0 flex items-center justify-center rounded-full font-semibold text-white bg-red-400"
          >
            {appName[0]}
          </span>
        )
      }
    </div>
  )
}

export default AppIcon