import Image from 'next/image'
import React from 'react'

// TODO: use cn to append classnames, and import this in campaign-card with its own custom style
const AppIcon = ({
  appIconUrl, 
  appName
}:{
  appIconUrl: string | null, 
  appName: string
}) => {
  return (
    <div>        {
      appIconUrl
        ? (
          <Image
            src={appIconUrl}
            alt="App icon url"
            width={50}
            height={50}
            className='rounded-lg'
          />
        )
        : (
          <span
            className="size-12 shrink-0 flex items-center justify-center rounded-lg font-semibold text-white bg-primary"
          >
            <p className="text-2xl">
              {appName[0]}
            </p>
          </span>
        )
      }
    </div>
  )
}

export default AppIcon