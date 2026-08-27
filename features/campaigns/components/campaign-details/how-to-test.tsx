import React from 'react'
import HowToTestList from './how-to-test-list'

const HowToTest = ({
  testInstructions
}: {
  testInstructions: string[]
}) => {
  return (
    <div className='lg:max-w-3xl'>
      <div className='flex items-center gap-2'>
        <h2 className='text-primary text-lg font-semibold'>How to Test</h2>
        <span className='flex-1 h-0.5 bg-card' />
      </div>
      <HowToTestList 
        testInstructions={testInstructions}
      />
    </div>
  )
}

export default HowToTest