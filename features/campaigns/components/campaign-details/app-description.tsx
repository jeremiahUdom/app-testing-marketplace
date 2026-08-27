import React from 'react'

const AppDescription = ({
  description
}:{
  description: string
}) => {
  return (
    <div className='lg:max-w-3xl flex flex-col gap-4'>
      <div className='flex items-center gap-2'>
        <h2 className='text-primary text-lg font-semibold'>Description</h2>
        <span className='flex-1 h-0.5 bg-card' />
      </div>
      <p className='text-base leading-relaxed text-foreground'>{description}</p>
    </div>
  )
}

export default AppDescription