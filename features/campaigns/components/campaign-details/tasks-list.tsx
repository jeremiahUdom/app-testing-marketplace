import React from 'react'
import TasksItem from './tasks-item'
import { JoinedCampaignTask } from '../../types/campaign'

const TasksList = ({
  tasks,
  onTaskCompleted,
  pendingTaskIds,
  canUpdateTasks,
}:{
  tasks: JoinedCampaignTask[],
  onTaskCompleted: (
    taskId: string, 
    completed: boolean,
  ) => void,
  pendingTaskIds: Set<string>,
  canUpdateTasks: boolean,
}) => {
  return (
    <ul className='divide-y divide-border'>
      {
        tasks.map((item) => (
          <TasksItem
            key={item.id}
            task={item}
            onTaskCompleted={onTaskCompleted} 
            isPending={pendingTaskIds.has(item.id)}
            canUpdateTasks={canUpdateTasks}
          />
        ))
      }
    </ul>
  )
}

export default TasksList
