import { Skeleton } from '@/components/ui/skeleton'
import { ArrowLeft } from 'lucide-react'

const loading = () => {
  return (
    <div className='flex flex-1 flex-col gap-8 w-full max-w-6xl mx-auto py-16'>
      <div className='flex gap-2 items-center text-muted-foreground'>
        <ArrowLeft />
        Back to campaigns
      </div>

      <div className="flex items-center gap-3">
        <Skeleton className="size-15 rounded-lg shrink-0" />
        <div className='flex flex-col gap-2'>
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>

      <div className='flex flex-col lg:flex-row gap-10 relative'>
        <div className='flex-1 min-w-0'>
          <div className='mb-4 lg:mb-8 flex flex-col gap-10'>
            <div className='lg:max-w-3xl flex flex-col gap-4'>
              <div className='flex items-center gap-2'>
                <Skeleton className="h-6 w-28" />
                <span className='flex-1 h-0.5 bg-card' />
              </div>
              <div className='flex flex-col gap-2'>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>

            <div className='lg:max-w-3xl'>
              <div className='flex items-center gap-2 mb-2'>
                <Skeleton className="h-6 w-28" />
                <span className='flex-1 h-0.5 bg-card' />
              </div>
              <ul className='divide-y divide-border'>
                {Array.from({ length: 4 }).map((_, idx) => (
                  <li className='flex items-center gap-4 lg:gap-6 py-4' key={idx}>
                    <Skeleton className='h-8 w-8 shrink-0 rounded-md' />
                    <Skeleton className='h-4 w-full max-w-sm' />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Skeleton className='h-11 w-full lg:w-40 rounded-md' />
        </div>

        <div className='order-first w-full lg:w-80 lg:order-0 flex flex-col lg:sticky lg:top-16 lg:self-start'>
          <div className='flex flex-col gap-6 w-full p-4 bg-card rounded-lg border border-border'>
            <div className='flex flex-col gap-2'>
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-4 w-28" />
            </div>

            <div className='flex flex-col gap-2'>
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="h-2 w-full rounded-full" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-2 w-2 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>

            <Skeleton className='h-11 w-full rounded-md' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default loading