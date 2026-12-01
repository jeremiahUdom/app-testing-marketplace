
"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Inbox } from "lucide-react"
import BrowseCampaignCard, {
  type BrowseCampaign,
} from "@/features/campaigns/components/browse-campaign-card"
import { getPublicCampaigns } from "@/features/campaigns/actions/get-public-campaigns"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

type BrowseCampaignListProps = {
  initialCampaigns: BrowseCampaign[]
  totalPages: number
  initialSuccess: boolean
  initialMessage: string
}

const BrowseCampaignList = ({
  initialCampaigns,
  totalPages,
  initialSuccess,
  initialMessage,
}: BrowseCampaignListProps) => {
  const [pages, setPages] = useState(totalPages)
  const [campaigns, setCampaigns] = useState(initialCampaigns)
  const [success, setSuccess] = useState(initialSuccess)
  const [initialError, setInitialError] = useState(
    initialSuccess ? null : initialMessage
  )
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sentinelRef = useRef<HTMLDivElement>(null)
  const loadingRef = useRef(false)

  const hasMore = page < pages

  const retryInitialLoad = async () => {
    setIsLoading(true)
    setInitialError(null)

    try {
      const result = await getPublicCampaigns(1)

      if (!result.success) {
        setInitialError(result.message)
      } else {
        setCampaigns(result.campaigns)
        setPages(result.totalPages)
        setPage(1)
        setSuccess(true)
      }
    } catch {
      setInitialError("Unable to fetch campaigns.")
    }

    setIsLoading(false)
  }

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMore) return

    loadingRef.current = true
    setIsLoading(true)
    setError(null)

    try {
      const nextPage = page + 1
      const result = await getPublicCampaigns(nextPage)

      if (!result.success) {
        setError(result.message)
      } else {
        setCampaigns((current) => [...current, ...result.campaigns])
        setPages(result.totalPages)
        setPage(nextPage)
      }
    } catch {
      setError("Unable to load more campaigns.")
    }

    loadingRef.current = false
    setIsLoading(false)
  }, [page, hasMore])


  useEffect(() => {
    const sentinel = sentinelRef.current

    if (!sentinel || !hasMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          void loadMore()
        }
      },
      { rootMargin: "300px" }
    )

    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [loadMore, hasMore])

  if (!success) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="size-4" />
        <AlertTitle>Unable to load campaigns</AlertTitle>
        <AlertDescription className="flex flex-col items-start gap-3">
          <p>{initialError}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={retryInitialLoad}
            disabled={isLoading}
          >
            {isLoading ? "Retrying..." : "Try again"}
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  if (campaigns.length === 0) {
    return (
      <section className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 text-center">
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Inbox className="size-5" aria-hidden="true" />
        </div>
        <h2 className="text-base font-semibold text-foreground">
          No campaigns to browse yet
        </h2>
        <p className="mt-1 max-w-sm text-sm leading-6 text-muted-foreground">
          Check back soon for apps looking for testers.
        </p>
      </section>
    )
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {campaigns.map((campaign) => (
          <li key={campaign.id} className="min-w-0">
            <BrowseCampaignCard campaign={campaign} />
          </li>
        ))}
      </ul>

      {hasMore && (
        <div
          ref={sentinelRef}
          className="flex min-h-16 items-center justify-center"
          aria-live="polite"
        >
          {isLoading && (
            <p className="text-sm text-muted-foreground">
              Loading more campaigns...
            </p>
          )}

          {error && (
            <button
              type="button"
              onClick={() => void loadMore()}
              className="text-sm text-primary underline underline-offset-4"
            >
              {error} Try again
            </button>
          )}
        </div>
      )}
    </>
  )
}

export default BrowseCampaignList