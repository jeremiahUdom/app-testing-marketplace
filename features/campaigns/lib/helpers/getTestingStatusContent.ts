import { ParticipantStatus } from '@/generated/prisma/enums'
import { CheckCircle2, CircleAlert, Clock3, type LucideIcon } from 'lucide-react'

export type TestingStatusContent = {
  title: string
  description: string
  icon: LucideIcon
  variant?: 'default' | 'destructive'
  canSubmit: boolean
}

export const getTestingStatusContent = ({
  status,
  rejectionReason,
  isEligibleForCompletion,
  remainingDays,
  creditsAwarded,
}: {
  status: ParticipantStatus
  rejectionReason: string | null
  isEligibleForCompletion: boolean
  remainingDays: number
  creditsAwarded: number
}): TestingStatusContent => {
  switch (status) {
    case ParticipantStatus.APPROVED:
      return {
        title: 'Testing approved',
        description: `Your campaign testing has been approved. You earned ${creditsAwarded} credits for completing this campaign.`,
        icon: CheckCircle2,
        canSubmit: false,
      }
    case ParticipantStatus.SUBMITTED:
      return {
        title: 'Completion submitted',
        description: 'Your completion is awaiting developer review.',
        icon: Clock3,
        canSubmit: false,
      }
    case ParticipantStatus.REJECTED:
      return {
        title: 'Completion needs attention',
        description: `${rejectionReason || 'The developer rejected your completion submission.'} Continue testing or address the requested issue, then submit completion again when you are ready.`,
        icon: CircleAlert,
        variant: 'destructive',
        canSubmit: true,
      }
    case ParticipantStatus.JOINED:
      return isEligibleForCompletion
        ? {
            title: 'You are eligible to complete testing',
            description: 'You have reached the required testing duration. Submit your completion for developer review.',
            icon: CheckCircle2,
            canSubmit: true,
          }
        : {
            title: 'Testing in progress',
            description:
              remainingDays === 1
                ? '1 day remains before you can submit completion.'
                : `${remainingDays} days remain before you can submit completion.`,
            icon: Clock3,
            canSubmit: false,
          }
    case ParticipantStatus.WITHDRAWN:
      return {
        title: 'You have left this campaign',
        description: 'Your testing progress is no longer active. You can rejoin if the campaign is still available.',
        icon: Clock3,
        canSubmit: false,
      }
    case ParticipantStatus.EXPIRED:
      return {
        title: 'Testing period expired',
        description: 'The testing period for this campaign has ended, so you can no longer submit your completion.',
        icon: Clock3,
        canSubmit: false,
      }
    default:
      return {
        title: 'Testing is unavailable',
        description: 'Your current participation status does not allow a completion submission.',
        icon: CircleAlert,
        variant: 'destructive',
        canSubmit: false,
      }
  }
}
