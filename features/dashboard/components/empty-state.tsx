import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

type Props = {
  title: string
  description: string
  path?: string
  action?: string
}

const EmptyState = ({ title, description, path , action}: Props) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center">
      <div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <span className="w-70 lg:w-100 mx-auto inline-block">
          <p className="text-muted-foreground text-xs lg:text-sm">{description}</p>
        </span>
      </div>
      {
        path &&
        <Link href={path} className="md:w-auto">
          <Button className="flex items-center gap-2">
            <Plus />
            {action}
          </Button>
        </Link>
      }
    </div>
  )
}

export default EmptyState