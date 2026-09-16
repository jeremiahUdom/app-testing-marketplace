"use client"

import React, { useState } from 'react'
import FeedbackList from './feedback-list'
import { Separator } from '@/components/ui/separator'
import FeedbackForm from './feedback-form'
import { Feedback } from '../../types/campaign'

// TODO: let users be able to reply a feedback
// TODO: let users be able to delete a feedback
// TODO: let users be able to edit a feedback

const Feedbacks = ({
  userProfilePictureUrl,
  myFeedbacks,
  campaignId,
  canSubmitFeedback,
}: {
  userProfilePictureUrl: string
  myFeedbacks: Feedback[],
  campaignId: string,
  canSubmitFeedback: boolean,
}) => {
  const [feedbacks, setFeedbacks] = useState(myFeedbacks)

  const handleFeedbackPosted = (newFeedback: Feedback) => {
    setFeedbacks((prev) => [...prev, newFeedback])
  }

  return (
    <div className="p-4 bg-card rounded-lg border border-border flex flex-col gap-4 items-start">
      <div className="w-full">
        <h3 className="text-lg font-semibold text-foreground">Write a Feedback</h3>
        <p className="text-sm text-muted-foreground">
          Tell the developer what worked, what didn&apos;t, and anything that felt off.
        </p>
      </div>

      <div className="flex flex-col gap-4 w-full">
        {
          feedbacks.length > 0 
          && (
            <FeedbackList 
              userProfilePictureUrl={userProfilePictureUrl}
              myFeedbacks={feedbacks}
            />
          )
        }

        <Separator />
        
        <FeedbackForm 
          userProfilePictureUrl={userProfilePictureUrl}
          onFeedbackPosted={handleFeedbackPosted}
          campaignId={campaignId}
          canSubmitFeedback={canSubmitFeedback}
        />
      </div>
    </div>
  )
}

export default Feedbacks
