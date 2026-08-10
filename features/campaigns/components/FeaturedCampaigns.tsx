// features/campaigns/components/FeaturedCampaigns.tsx
import { ArrowUpRight } from 'lucide-react'
import CampaignsGrid from './CampaignsGrid'
import type { Campaign } from '../types/campaign'
import Link from 'next/link'

interface FeaturedCampaignsProps {
  campaigns: Campaign[]
}

const FeaturedCampaigns = ({ campaigns }: FeaturedCampaignsProps) => {
  return (
    <section className="bg-surface py-20 sm:py-24 md:py-28 px-4">
      <div className="max-w-6xl mx-auto my-0">
        {/* Header row */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              Open now
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Featured campaigns
            </h2>
          </div>
          

          <Link
            href='/campaigns'
            className='hidden md:flex items-center text-primary px-4 py-2 border border-border-soft rounded-md hover:bg-surface transition-all'
          >
            <ArrowUpRight />
            View all
          </Link>
        </div>

        <CampaignsGrid campaigns={campaigns} />

        <div className="flex flex-col items-center">
          <Link
            href='/campaigns'
            className='flex mt-10 w-max md:hidden items-center text-primary px-4 py-2 border border-border-soft rounded-md hover:bg-surface transition-all'
          >
            <ArrowUpRight />
            View all
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedCampaigns