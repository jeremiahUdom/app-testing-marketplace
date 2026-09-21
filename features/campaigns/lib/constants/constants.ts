import { CampaignStatus, ParticipantStatus } from "@/generated/prisma/enums";
import { CreatedCampaignTabItem, Filter } from "../../types/campaign";

export const REWARD_PER_TESTER = 5
export const INITIAL_TESTERS_NEEDED = 12

export const FILTER_STATUS_MAP: Record<Filter, CampaignStatus[]> = {
  all: [
    CampaignStatus.OPEN,
    CampaignStatus.FULL,
    CampaignStatus.CLOSED,
    CampaignStatus.CANCELLED,
  ],
  active: [
    CampaignStatus.OPEN,
    CampaignStatus.FULL,
  ],
  closed: [
    CampaignStatus.CLOSED,
  ],
  cancelled: [
    CampaignStatus.CANCELLED,
  ],
};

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
  REJECTED: "",
} as const

export const participantStatusStyles: Record<ParticipantStatus, string> = {
  JOINED: "bg-primary/10 text-primary",
  SUBMITTED: "bg-warning/10 text-warning",
  APPROVED: "bg-success/10 text-success",
  EXPIRED: "bg-warning/10 text-warning",
  WITHDRAWN: "bg-muted text-muted-foreground",
  REJECTED: "",
} as const
