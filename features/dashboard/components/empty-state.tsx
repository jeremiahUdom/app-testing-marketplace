import { Button } from '@/components/ui/button'
import { LucideIcon, Plus } from 'lucide-react'
import Link from 'next/link'

type Props = {
  icon?: LucideIcon
  title: string
  description: string
  path?: string
  action?: string
}

const EmptyState = ({ icon: Icon, title, description, path , action}: Props) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center">
      {Icon && <Icon className="size-8 text-muted-foreground" />}

      <div className='px-4 lg:px-8'>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="text-muted-foreground text-center text-xs lg:text-sm">{description}</p>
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