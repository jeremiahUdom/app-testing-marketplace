import { CampaignTask } from '@/generated/prisma/client'
import React from 'react'

const TaskItem = ({
  task,
}: {
  task: Omit<CampaignTask, "updatedAt" | "createdAt">
}) => {
  return (
    <li className="flex items-start gap-3 sm:gap-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-card text-sm font-medium">
        {task.order}
      </span>
      <p className="min-w-0 flex-1 wrap-break-word leading-6 text-foreground/80">
        {task.task}
      </p>
    </li>
  )
}

export default TaskItem