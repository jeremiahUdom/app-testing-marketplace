"use client"
import { JoinedCampaignTask } from '../../types/campaign'
import { TaskCompletionCheckbox } from './task-completion-checkbox'

const TasksItem = ({
  task,
  onTaskCompleted,
  isPending,
  canUpdateTasks,
}:{
  task: JoinedCampaignTask,
  onTaskCompleted: (
    taskId: string, 
    completed: boolean
  ) => void,
  isPending: boolean,
  canUpdateTasks: boolean,
}) => {
  const isCompleted = task.status === "COMPLETED"
  
  return (
    <li className='flex items-start gap-4 lg:gap-6 py-4'>
      <div className='flex items-start gap-4 lg:gap-6'>
        <TaskCompletionCheckbox 
          checked={isCompleted}
          isPending={isPending || !canUpdateTasks}
          onCompletedChange={
            (value) => onTaskCompleted(
              task.id, 
              value
            ) 
          }
        />
        
        <p 
          className={`text-foreground 
            ${isCompleted 
              ? 'line-through text-muted-foreground' 
              : ''
            }
          `}
        >
          {task.task}
        </p>
      </div>
    </li>
  )
}

export default TasksItem
