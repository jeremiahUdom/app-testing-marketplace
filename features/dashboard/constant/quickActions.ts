import { Plus, Search, ListTodo } from "lucide-react";

export const QUICK_ACTIONS = [
  {
    id: "id-1",
    title: "Create Campaign",
    description: "Start a new campaign from scratch",
    icon: Plus,
    path: "/campaigns/create",
  },
  {
    id: "id-2",
    title: "Browse Campaigns",
    description: "Earn credits by testing campaigns",
    icon: Search,
    path: "/campaigns",
  },
  {
    id: "id-3",
    title: "Manage Campaigns",
    description: "Manage your active campaigns",
    icon: ListTodo,
    path: "/dashboard/campaigns?tab=created&status=all",
  }
] as const