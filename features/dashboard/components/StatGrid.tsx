import React from 'react'
import StatCard from './StatCard'

const StatGrid = () => {
  return (
    <div className='grid grid-cols-2 gap-2 md:grid md:grid-cols-3'>
      <StatCard />
      <StatCard />
      <StatCard />
    </div>
  )
}

export default StatGrid