import { Textarea } from '@/components/ui/textarea'
import React, { useState } from 'react'

const AppDescriptionInput = () => {
  const [description, setDescription] = useState("")

  return (
    <>
      <Textarea
        id='description'
        name='description' 
        placeholder="Briefly describe your app and what it does..." 
        className='text-sm'
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={500}
      />

      <p className="text-xs text-muted-foreground text-right">
        {description.length}/500
      </p>
    </>
  )
}

export default AppDescriptionInput