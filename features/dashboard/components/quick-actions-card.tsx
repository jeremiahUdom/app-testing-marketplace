import React from 'react'
import Card from './card'
import QuickActionItem from './quick-action-item'
import { QUICK_ACTIONS } from '../constant/quickActions'

const QuickActionsCard = () => {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="font-semibold text-foreground text-base">Quick Actions</p>
      </div>
      <div className="flex flex-col gap-2 mt-4">
        {
          QUICK_ACTIONS.map((item) => (
            <QuickActionItem 
              key={item.id}
              title={item.title}
              description={item.description}
              icon={item.icon}
              path={item.path}
            />
          ))
        }
      </div>  
    </Card>
  )
}

export default QuickActionsCard