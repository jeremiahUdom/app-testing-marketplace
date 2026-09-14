import { Feedback } from "../../types/campaign"
import FeedbackItem from "./feedback-item"

const FeedbackList = ({
  userProfilePictureUrl,
  myFeedbacks,
}: {
  userProfilePictureUrl: string
  myFeedbacks: Feedback[],
}) => {

  return(
    <ul className="w-full flex flex-col gap-4">
      {
        myFeedbacks.map((item) => (
          <FeedbackItem 
            key={item.id}
            userProfilePictureUrl={userProfilePictureUrl}
            feedback={item}
          />
        ))
      }
    </ul>
  )
}

export default FeedbackList