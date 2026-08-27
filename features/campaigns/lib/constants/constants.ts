import { CampaignStatus } from "@/generated/prisma/enums";
import { Filter } from "../../types/campaign";

export const REWARD_PER_TESTER = 3
export const INITIAL_TESTERS_NEEDED = 12

export const FILTER_STATUS_MAP: Record<Filter, CampaignStatus[]> = {
  all: [
    CampaignStatus.OPEN,
    CampaignStatus.FULL,
    CampaignStatus.COMPLETED,
    CampaignStatus.CANCELLED,
  ],
  active: [
    CampaignStatus.OPEN,
    CampaignStatus.FULL,
  ],
  completed: [
    CampaignStatus.COMPLETED,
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
  COMPLETED: {
    label: "Completed",
    variant: "default",
  },
  CANCELLED: {
    label: "Cancelled",
    variant: "destructive",
  },
  EXPIRED: {
    label: "expired",
    variant: "secondary",
  }
} as const