import React from 'react'

const HowToTestItem = ({
  idx,
  item,
}:{
  idx: number,
  item: string,
}) => {
  return (
    <li className='flex items-center gap-4 lg:gap-6 py-4'>
      <span className='text-muted-foreground h-8 flex justify-center items-center w-8 shrink-0 bg-card border border-border rounded-md'>
        <p className='text-xs'>
          {String(idx + 1).padStart(2, "0")}
        </p>
      </span>
      <p className='text-foreground'>
        {item}
      </p>
    </li>
  )
}

export default HowToTestItem