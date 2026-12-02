import CampaignInstructions from '@/features/campaigns/components/campaign-instructions'
import CampaignOverview from '@/features/campaigns/components/campaign-overview'
import { ExternalLink, Mail } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

type CreatedCampaignDetailsTabProps = {
  appName: string
  appIconUrl: string | null
  description: string
  instructions: string[] | null
  testingLink: string
  contactEmail: string
}

const CreatedCampaignDetailsTab = ({
  appName,
  appIconUrl,
  description,
  instructions,
  testingLink,
  contactEmail,
}: CreatedCampaignDetailsTabProps) => {
  return (
    <div className="flex flex-col space-y-6">
      <CampaignOverview
        appName={appName}
        appIconUrl={appIconUrl}
        description={description}
        label="Created campaign"
      />

      <CampaignInstructions instructions={instructions} />

      <section className="grid gap-6 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2 sm:p-7">
        <div>
          <div className="flex items-center gap-2">
            <ExternalLink className="size-4 text-primary" />
            <h2 className="text-sm font-semibold">Testing link</h2>
          </div>
          <Link
            href={testingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 break-all text-sm text-primary hover:underline"
          >
            {testingLink}
            <ExternalLink className="size-3 shrink-0" />
          </Link>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <Mail className="size-4 text-primary" />
            <h2 className="text-sm font-semibold">Contact email</h2>
          </div>
          <Link
            href={`mailto:${contactEmail}`}
            className="mt-3 inline-block break-all text-sm text-primary hover:underline"
          >
            {contactEmail}
          </Link>
        </div>
      </section>
    </div>
  )
}

export default CreatedCampaignDetailsTab