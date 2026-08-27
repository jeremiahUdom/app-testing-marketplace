import CampaignCardSkeleton from './campaign-card-skeleton'

const CampaignsGridSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {
        Array.from({ length: 6 }).map((_, i) => (
          <CampaignCardSkeleton key={i} />
        ))
      }
    </div>
  )
}

export default CampaignsGridSkeleton