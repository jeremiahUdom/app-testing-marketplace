import AppIcon from '@/features/campaigns/components/campaign-details/app-icon'
import { Button } from '@/components/ui/button'
import { ExternalLink } from 'lucide-react'
import Link from 'next/link'

interface CampaignHeaderProps {
  appName: string
  appIconUrl: string | null
  creatorUsername: string | null
  googlePlayTestLink: string
}

const CampaignHeader = ({
  appName,
  appIconUrl,
  creatorUsername,
  googlePlayTestLink,
}: CampaignHeaderProps) => {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:gap-0 lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <AppIcon
          appIconUrl={appIconUrl}
          appName={appName}
        />

        <div>
          <h1 className="text-foreground font-bold text-lg">
            {appName}
          </h1>

          <Link
            href={`/users/${creatorUsername}`}
            className="text-muted-foreground text-sm hover:text-foreground transition-colors"
          >
            @{creatorUsername}
          </Link>
        </div>
      </div>

      <Button
        nativeButton={false}
        render={
          <Link
            href={googlePlayTestLink}
            target="_blank"
            rel="noopener noreferrer"
          />
        }
      >
        <ExternalLink className="w-4 h-4" />
        Open in Google Play
      </Button>
    </div>
  )
}

export default CampaignHeader