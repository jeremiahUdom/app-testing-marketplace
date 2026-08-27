import Footer from '@/components/layout/footer/Footer'
import { Skeleton } from '@/components/ui/skeleton'
import CampaignsGridSkeleton from '@/features/campaigns/components/campaign-grid-skeleton'

const loading = () => {
  return (
    <div className='flex flex-col gap-8 w-full max-w-6xl mx-auto py-16'>
      <div className="space-y-1">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-4 w-64" />
      </div>
      <CampaignsGridSkeleton />
      <Footer />
    </div>
  )
}

export default loading