import { ActivityType } from "@/generated/prisma/enums";
import { BadgeCheck, Ban, CheckCircle, Clock, Coins, LogOut, LucideIcon, MessageSquare, Plus, RotateCcw, UserPlus, Wallet, XCircle } from "lucide-react";

export const activityIcons: Record<ActivityType, LucideIcon> = {
  CAMPAIGN_CREATED: Plus,
  CAMPAIGN_JOINED: UserPlus,
  CAMPAIGN_COMPLETED: CheckCircle,
  CAMPAIGN_CANCELLED: Ban,

  TESTER_JOINED: UserPlus,
  TEST_COMPLETED: CheckCircle,

  PARTICIPATION_APPROVED: BadgeCheck,
  PARTICIPATION_REJECTED: XCircle,
  PARTICIPATION_WITHDRAWN: LogOut,
  PARTICIPATION_EXPIRED: Clock,

  CREDITS_EARNED: Coins,
  CREDITS_REFUNDED: RotateCcw,
  CREDITS_DEPOSITED: Wallet,

  FEEDBACK_SUBMITTED: MessageSquare,
  FEEDBACK_RECEIVED: MessageSquare,
}