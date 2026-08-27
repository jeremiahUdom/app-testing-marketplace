import { Progress } from '@/components/ui/progress'
import React from 'react'

const TesterProgress = ({
  testersJoined,
  testersNeeded,
}:{
  testersJoined: number,
  testersNeeded: number,
}) => {
  const progressValue = (testersJoined/testersNeeded) * 100
  
  return (
    <div className='flex flex-col gap-2'>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          <p>
            Testers
          </p>
        </span>
        <span className="text-foreground text-semibold">
          <p>
            {testersJoined} / {testersNeeded} testers
          </p>
        </span>
      </div>
      <Progress value={progressValue} />
      <div className="flex items-center justify-between text-sm">
        <span className='flex items-center gap-2'>
          <span className='inline-block w-2 h-2 rounded-full bg-warning' />
          <p className='text-warning'>
            {testersNeeded - testersJoined} slots left
          </p>
        </span>
      </div>
    </div>
  )
}

export default TesterProgress