import React from 'react'
import HowToTestItem from './how-to-test-item'

const HowToTestList = ({
  testInstructions
}:{
  testInstructions: string[]
}) => {
  return (
    <ul className='divide-y divide-border'>
      {
        testInstructions.map((item, _idx) => (
          <HowToTestItem 
            key={_idx}
            idx={_idx}
            item={item}
          />
        ))
      }
    </ul>
  )
}

export default HowToTestList