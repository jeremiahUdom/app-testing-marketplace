import { CampaignTask } from '@/generated/prisma/client'
import React from 'react'
import TaskItem from './task-item'

const TasksLists = ({
  tasks
}: {
  tasks: Omit<CampaignTask, "updatedAt" | "createdAt">[],
}) => {
  return (
    <ul className="flex flex-col gap-4">
      {
        tasks && tasks.map((item) => (
          <TaskItem 
            key={item.id}
            task={item}
          />
        ))
      }
    </ul>
  )
}

export default TasksLists