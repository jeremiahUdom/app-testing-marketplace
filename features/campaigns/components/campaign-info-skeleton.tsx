import { Skeleton } from '@/components/ui/skeleton'

const CampaignInfoSkeleton = () => {
  return (
    <div className='flex flex-row items-center gap-2'>
      <Skeleton className='size-6 lg:size-8 rounded-full' />
      <Skeleton className="h-3 w-24 lg:w-32" />
    </div>
  )
}

export default CampaignInfoSkeleton