"use client"
import React, { startTransition, useOptimistic, useState } from 'react'
import TasksList from './tasks-list'
import { JoinedCampaignTask } from '../../types/campaign'
import { toggleTaskStatus } from '../../actions/toggleTaskStatus'

// TODO: display errors
const Tasks = ({
  tasks,
  campaignId,
  canUpdateTasks,
}: {
  tasks: JoinedCampaignTask[],
  campaignId: string,
  canUpdateTasks: boolean,
}) => {
  const [optimisticTasks, updateOptimisticTask] = useOptimistic(
    tasks,
    (currentTasks, updatedTask: JoinedCampaignTask) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
  )
  const [pendingTaskIds, setPendingTaskIds] = useState<Set<string>>(new Set())

  const completedTasks = optimisticTasks.filter(
    (task) => task.status === "COMPLETED"
  )

  const handleTaskCompleted = (
    taskId: string, 
    completed: boolean,
  ) => {
    if (!canUpdateTasks) return

    const task = optimisticTasks.find(
      (task) => task.id === taskId 
    )

    if (!task) return

    const updatedTask: JoinedCampaignTask = {
      ...task, 
      status: completed 
        ? "COMPLETED" 
        : "PENDING", 
    }

    startTransition(async () => {     
      updateOptimisticTask(updatedTask) 
      setPendingTaskIds(prev => new Set(prev).add(taskId))

      try {
        const result = await toggleTaskStatus(taskId, campaignId) 

        if (!result.success) { 
          updateOptimisticTask(task) 
        }
        
        setPendingTaskIds(prev => {
          const next = new Set(prev)
          next.delete(taskId)
          return next
        }) 
      } catch (error) {
        console.error("Failed to mark task as complete", error)
        updateOptimisticTask(task)
        setPendingTaskIds(prev => {
          const next = new Set(prev)
          next.delete(taskId)
          return next
        }) 
      }
    })
  }

  return (
    <div className='p-4 bg-card rounded-lg border border-border'>
      <div className='flex items-center justify-between'>
        <h3 className='text-foreground text-lg font-semibold'>Tasks</h3>
        <p className='text-muted-foreground text-sm'>{completedTasks.length}/{optimisticTasks.length} completed</p>
      </div>

      <TasksList 
        tasks={optimisticTasks}
        onTaskCompleted={handleTaskCompleted}
        pendingTaskIds={pendingTaskIds}
        canUpdateTasks={canUpdateTasks}
      />
    </div>
  )
}

export default Tasks
