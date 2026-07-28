import { CircleCheck } from 'lucide-react'

interface StatItemProps {
  label: string
}

const HeroStatItem = ({ label }: StatItemProps) => {
  return (
    <span className="flex items-center gap-1.5">
      <CircleCheck className="w-4 h-4 text-success" />
      {label}
    </span>
  )
}

export default HeroStatItem