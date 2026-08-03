import { CoinsIcon } from 'lucide-react'
import React from 'react'

const StatCard = () => {
  return (
    <div className='bg-card border border-border-soft rounded-lg p-4'>
      <div className="">
        <p className='text-muted capitalise'>Credits</p>
        <h2>47</h2>
      </div>
      <div className="">
        <CoinsIcon />
      </div>
    </div>
  )
}

export default StatCard