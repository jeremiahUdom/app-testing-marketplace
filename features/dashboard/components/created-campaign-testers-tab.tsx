
import { getCreatedCampaignMembers } from "@/features/dashboard/actions/get-created-campaign-members"
import CreatedCampaignTestersTable from "./created-campaign-testers-table"

type CreatedCampaignTestersTabProps = {
  campaignId: string
}

const CreatedCampaignTestersTab = async ({
  campaignId,
}: CreatedCampaignTestersTabProps) => {
  const result = await getCreatedCampaignMembers(campaignId)

  if (!result.success) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-semibold">Campaign testers</h2>
        <p className="mt-2 text-sm text-destructive">
          {result.message}
        </p>
      </div>
    )
  }

  const members = result.members

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6">
        <h2 className="font-semibold">Campaign testers</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {members.length} {members.length === 1 ? "tester" : "testers"} joined
          this campaign.
        </p>
      </div>

      {members.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          No testers have joined this campaign yet.
        </p>
      ) : (
        <CreatedCampaignTestersTable members={members} />
      )}
    </div>
  )
}

export default CreatedCampaignTestersTab
