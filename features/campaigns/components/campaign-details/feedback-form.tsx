"use client"

import { Button } from '@/components/ui/button'
import React, { useState } from 'react'
import Image from 'next/image'
import { Feedback } from '../../types/campaign'
import { postFeedback } from '../../actions/postFeedback'
import { Loader2 } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'

const FeedbackForm = ({
  userProfilePictureUrl,
  onFeedbackPosted,
  campaignId,
  canSubmitFeedback,
}:{
  userProfilePictureUrl: string,
  onFeedbackPosted: (feedback: Feedback) => void,
  campaignId: string,
  canSubmitFeedback: boolean,
}) => {
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState("")
  const [feedback, setFeedback] = useState("")

  const handlePostFeedback = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    
    if (typeof feedback !== "string") {
      setError("Invalid feedback.")
      return
    }
    
    setIsPending(true)

    try {
      const res = await postFeedback(campaignId, feedback)

      if (!res.success) {
        setError(res.message)
        setIsPending(false)
        return
      }

      if (!res.feedback) {
        setError("Failed to submit feedback. Please try again.")
        setIsPending(false)
        return
      }

      onFeedbackPosted(res.feedback)
      setIsPending(false)
      setFeedback("")
    } catch (error) {
      console.error("Failed to submit feedback. Please try again.", error)
      setError("Failed to submit feedback. Please try again.")
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handlePostFeedback} className='flex flex-col gap-2 w-full'>
      <div className="flex gap-2 items-start">
        <Image 
          src={userProfilePictureUrl}
          alt="User Profile"
          width={25}
          height={25}
          className="rounded-full"
        />
        <div className="flex flex-col w-full">
          <Textarea
            className="border-0 bg-transparent dark:bg-transparent shadow-none text-sm outline-none focus:bg-transparent focus-visible:ring-0 resize-none min-h-9"
            placeholder='Share your thoughts here...'
            name='feedback'
            id='feedback'
            disabled={isPending || !canSubmitFeedback}
            onChange={(e) => setFeedback(e.target.value)}
            maxLength={2000}
            value={feedback}
          />
          <div className='flex justify-between px-2.5'>
            {error 
              ? (
                <p className="text-sm text-destructive">
                  {error}
                </p>
              )
              : (
                <span />
              ) 
            }
            <span className="text-xs text-muted-foreground">
              {feedback.length}/2000
            </span>
          </div>
        </div>
      </div>

      <Button type="submit" className="text-sm self-end" disabled={isPending || !canSubmitFeedback}>
        {
          isPending
          ? <Loader2 className='h-6 w-6 animate-spin' />
          : "Post"
        }
      </Button>
    </form>
  )
}

export default FeedbackForm
