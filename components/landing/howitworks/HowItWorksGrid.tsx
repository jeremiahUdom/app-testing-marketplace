import { Plus, Users, Link2 } from 'lucide-react'
import HowItWorksCard from './HowItWorksCard'

const steps = [
  {
    icon: <Plus className="w-5 h-5" />,
    number: '01',
    description: 'Set your app, reward per tester, and number of testers needed. Credits are reserved on publish.',
  },
  {
    icon: <Users className="w-5 h-5" />,
    number: '02',
    description: 'Other developers install your app, complete the testing requirements, and submit detailed feedback.',
  },
  {
    icon: <Link2 className="w-5 h-5" />,
    number: '03',
    description: 'Approve submissions to release credits to testers. Unused slots are refunded to your balance.',
  },
]

const HowItWorksGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {steps.map((step) => (
        <HowItWorksCard key={step.number} {...step} />
      ))}
    </div>
  )
}

export default HowItWorksGrid