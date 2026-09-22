"use client"
import EmptyState from "@/features/dashboard/components/empty-state";
import { ParticipantStatus } from "@/generated/prisma/enums";
import { Inbox } from "lucide-react";
import SubmissionItem from "./submission-item";
import { useState } from "react";

const Submissions = ({
  testers = [],
  campaignId,
}: {
  testers: {
    id: string,
    userId: string;
    image: string | null;
    username: string | null;
    email: string;
    status: ParticipantStatus;
    completedAt: Date;
    testDeadline: Date;
  }[]
  campaignId: string
}) => {
  const [submissions, setSubmissions] = useState(testers)
  
  const handleApproved = (participantId: string) => {
    setSubmissions((prev) =>
      prev.filter((tester) => tester.userId !== participantId)
    )
  }

  if (testers.length === 0) {
    return (
      <div className="flex w-full h-full">
        <EmptyState 
          icon={Inbox}
          title="No submissions yet"
          description="When a tester finishes their tasks, their submission will show up here for you to review."
        />
      </div>
    )
  }

  return (
    <div className="w-full h-full">
      <ul className="flex flex-col gap-2 w-full h-full lg:gap-4">
        {
          submissions.map((item) => (
            <SubmissionItem 
              key={item.userId}
              tester={item}
              campaignId={campaignId}
              onApproved={handleApproved}
            />
          ))
        }
      </ul>
    </div>
  )
}

export default Submissions