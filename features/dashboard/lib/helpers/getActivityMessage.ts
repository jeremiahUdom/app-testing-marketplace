import { RecentActivity } from "@/features/campaigns/types/campaign"

export const getActivityMessage = (activity: RecentActivity) => {
  const actor = activity.actor?.username ?? activity.actor?.name ?? "Someone"
  const campaign = activity.campaign?.appName ?? "a campaign"

  switch (activity.type) {
    case "CAMPAIGN_CREATED":
      return `You created ${campaign}`

    case "CAMPAIGN_JOINED":
      return `You joined ${campaign}`

    case "CAMPAIGN_COMPLETED":
      return `${campaign} was completed`

    case "CAMPAIGN_CANCELLED":
      return `${campaign} was cancelled`

    case "TESTER_JOINED":
      return `@${actor} joined ${campaign}`

    case "TEST_COMPLETED":
      return `@${actor} completed testing for ${campaign}`

    case "PARTICIPATION_APPROVED":
      return `@${actor} was approved for ${campaign}`

    case "PARTICIPATION_REJECTED":
      return `@${actor} was rejected from ${campaign}`

    case "PARTICIPATION_WITHDRAWN":
      return `@${actor} left ${campaign}`

    case "PARTICIPATION_EXPIRED":
      return `@${actor}'s participation in ${campaign} expired`

    case "CREDITS_EARNED":
      return `${activity.creditTransaction?.amount ?? 0} credits earned`

    case "CREDITS_REFUNDED":
      return `${activity.creditTransaction?.amount ?? 0} credits refunded`

    case "CREDITS_DEPOSITED":
      return `${activity.creditTransaction?.amount ?? 0} credits deposited for ${activity.campaign?.appName}`

    case "FEEDBACK_SUBMITTED":
      return `@${actor} submitted feedback for ${campaign}`

    case "FEEDBACK_RECEIVED":
      return `You received feedback for ${campaign}`

    default:
      return "Activity occurred"
  }
}