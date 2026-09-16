import { CampaignTask } from '@/generated/prisma/client'
import React from 'react'
import TasksLists from './tasks-lists'

const Tasks = ({
  tasks,
}: {
  tasks: Omit<CampaignTask, "updatedAt" | "createdAt">[],
}) => {
  return (
    <div>
      <h2 className="font-semibold text-foreground text-base mb-2">Tasks</h2>

      <div>
        <TasksLists 
          tasks={tasks}
        />
      </div>
    </div>
  )
}

export default Tasks