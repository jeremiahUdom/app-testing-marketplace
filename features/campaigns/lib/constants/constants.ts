import { CampaignStatus, ParticipantStatus } from "@/generated/prisma/enums";
import { CreatedCampaignTabItem, CampaignFilter } from "../../types/campaign";
import { CampaignParticipant } from "@/generated/prisma/client";

export const REWARD_PER_TESTER = 5
export const INITIAL_TESTERS_NEEDED = 12

export const CREATED_CAMPAIGN_FILTER_MAP: Record<CampaignFilter, CampaignStatus> = {
  active: CampaignStatus.OPEN,
  history: CampaignStatus.CLOSED,
}

export const JOINED_CAMPAIGN_FILTER_MAP: Record<CampaignFilter, ParticipantStatus[]> = {
  active: [ParticipantStatus.JOINED, ParticipantStatus.SUBMITTED],
  history: [ParticipantStatus.APPROVED, ParticipantStatus.EXPIRED, ParticipantStatus.WITHDRAWN]
}

export const STATUS_CONFIG = {
  OPEN: {
    label: "Active",
    variant: "active",
  },
  FULL: {
    label: "Full",
    variant: "secondary",
  },
  CLOSED: {
    label: "Closed",
    variant: "default",
  },
  CANCELLED: {
    label: "Cancelled",
    variant: "destructive",
  },
} as const

export const createdCampaignTabs: CreatedCampaignTabItem[] = [
  {
    value: "overview",
    label: "Overview",
  },
  {
    value: "testers",
    label: "Testers",
  },
  {
    value: "submissions",
    label: "Submissions",
  },
  {
    value: "feedbacks",
    label: "Feedbacks",
  },
  {
    value: "settings",
    label: "Settings",
  }
]

export const participantStatusLabels: Record<ParticipantStatus, string> = {
  JOINED: "Still Testing",
  SUBMITTED: "Awaiting Review",
  APPROVED: "Approved",
  EXPIRED: "Expired",
  WITHDRAWN: "Withdrawn",
} as const

export const participantStatusStyles: Record<ParticipantStatus, string> = {
  JOINED: "bg-primary/10 text-primary",
  SUBMITTED: "bg-warning/10 text-warning",
  APPROVED: "bg-success/10 text-success",
  EXPIRED: "bg-warning/10 text-warning",
  WITHDRAWN: "bg-muted text-muted-foreground",
} as const
