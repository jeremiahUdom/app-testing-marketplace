// features/campaigns/mockData.ts
import { Campaign } from "@/features/campaigns/types/campaign";

export const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Trackly — Habit Tracker',
    status: 'active',
    description: 'A minimalist habit tracker focused on daily streaks and visual progress.',
    testersCount: 13,
    testersGoal: 20,
    slotsLeft: 7,
    rewardPerTester: 5,
    postedAt: '2 hours ago',
    avatarInitial: 'T',
    avatarColor: 'bg-purple-500',
  },
  {
    id: '2',
    name: 'Spendwise Finance',
    status: 'active',
    description: 'Smart personal finance app with AI-powered spending insights and budgeting.',
    testersCount: 12,
    testersGoal: 15,
    slotsLeft: 3,
    rewardPerTester: 8,
    postedAt: '5 hours ago',
    avatarInitial: 'S',
    avatarColor: 'bg-emerald-500',
  },
  {
    id: '3',
    name: 'Lumina — Sleep Sounds',
    status: 'active',
    description: 'Ambient soundscapes and sleep timers for better rest. 40+ curated tracks.',
    testersCount: 12,
    testersGoal: 30,
    slotsLeft: 18,
    rewardPerTester: 4,
    postedAt: '1 day ago',
    avatarInitial: 'L',
    avatarColor: 'bg-blue-500',
  },
]