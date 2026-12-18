
"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Boxes } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export type BrowseCampaign = {
  id: string
  appName: string
  description: string
  appIconUrl: string | null
  isDemo: boolean | null
}

type BrowseCampaignCardProps = {
  campaign: BrowseCampaign
}

const BrowseCampaignCard = ({ campaign }: BrowseCampaignCardProps) => {
  const [imageFailed, setImageFailed] = useState(false)
  const showFallback = !campaign.appIconUrl || imageFailed
  const imageSrc = campaign.appIconUrl ?? ""

  return (
    <Card className="flex h-full flex-col border-border bg-card py-0 transition-all duration-200 hover:-translate-y-0.5 hover:ring-primary/30">
      <CardHeader className="gap-4 px-5 pt-5">
        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
          {showFallback ? (
            <Boxes className="size-6" aria-hidden="true" />
          ) : (
            <Image
              src={imageSrc}
              alt={`${campaign.appName} app icon`}
              width={56}
              height={56}
              className="size-full bg-background object-cover"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>

        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-2 min-h-10 text-base leading-5">
            {campaign.appName}
          </CardTitle>

          {campaign.isDemo && (
            <Badge variant="secondary" className="shrink-0">
              Demo
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 px-5">
        <p className="line-clamp-3 min-h-18 text-sm leading-6 text-muted-foreground">
          {campaign.description}
        </p>
      </CardContent>

      <CardFooter className="px-5 py-4">
        <Button
          variant="outline"
          className="w-full"
          render={<Link href={`/campaigns/${campaign.id}`} />}
          nativeButton={false}
        >
          View details
          <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  )
}

export default BrowseCampaignCard
