export interface Campaign {
  id: string
  name: string
  status: 'active' | 'closed' | 'paused'
  description: string
  testersCount: number
  testersGoal: number
  slotsLeft: number
  rewardPerTester: number
  postedAt: string // ISO string, formatted for display via a helper
  avatarInitial: string
  avatarColor: string // Tailwind bg class, e.g. 'bg-purple-500'
}