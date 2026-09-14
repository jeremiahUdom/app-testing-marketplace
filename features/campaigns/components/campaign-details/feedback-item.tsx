import Image from "next/image"
import { Feedback } from "../../types/campaign"
import { formatDatePosted } from "../../lib/helpers/formatTimeAgo"

const FeedbackItem = ({
  userProfilePictureUrl,
  feedback,
}: {
  userProfilePictureUrl: string
  feedback: Feedback,
}) => {
  const datePosted = formatDatePosted(feedback.createdAt)

  return (
    <li className="flex gap-2 items-start w-full">
      <Image 
        src={userProfilePictureUrl}
        alt="User Profile"
        width={25}
        height={25}
        className="rounded-full"
      />

      <div className="text-sm">
        <div className="flex gap-2 items-center">
          <p className="text-foreground font-semibold">You</p>
          <p className="text-xs text-muted-foreground">{datePosted}</p>
        </div>
        <p className="text-foreground/80">
          {feedback.feedback}
        </p>
      </div>
    </li>
  )
}

export default FeedbackItem