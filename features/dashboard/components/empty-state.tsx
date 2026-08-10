import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

type Props = {
  title: string
  description: string
  path: string
}

const EmptyState = ({ title, description, path }: Props) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center">
      <div>
        <p className="font-semibold text-foreground text-sm">{title}</p>
        <p className="text-muted-foreground text-xs">{description}</p>
      </div>
      <Link href={path} className="md:w-auto">
        <Button className="flex items-center gap-2">
          <Plus />
          Create Campaign
        </Button>
      </Link>
    </div>
  )
}

export default EmptyState