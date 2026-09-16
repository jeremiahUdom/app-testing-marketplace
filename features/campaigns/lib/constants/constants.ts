import { CampaignStatus } from "@/generated/prisma/enums";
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
    count: 3,
  },
  {
    value: "submissions",
    label: "Submissions",
    count: 3,
  },
  {
    value: "feedbacks",
    label: "Feedbacks",
    count: 3,
  },
]
