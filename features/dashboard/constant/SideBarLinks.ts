import {
  LayoutDashboard,
  Search,
  Plus,
  FolderKanban,
  Coins,
  Settings,
} from "lucide-react";

export const SIDEBAR_GROUPS = [
  {
    id: "overview",
    label: "Overview",
    items: [
      {
        id: "dashboard",
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    id: "campaigns",
    label: "Campaigns",
    items: [
      {
        id: "browse-campaigns",
        title: "Browse Campaigns",
        href: "/campaigns",
        icon: Search,
      },
      {
        id: "create-campaign",
        title: "Create Campaign",
        href: "/campaigns/create",
        icon: Plus,
      },
      {
        id: "my-campaigns",
        title: "My Campaigns",
        href: "/dashboard/campaigns?tab=created&filter=all",
        icon: FolderKanban,
      },
    ],
  },
  {
    id: "account",
    label: "Account",
    items: [
      {
        id: "credits",
        title: "Credits",
        href: "/credits",
        icon: Coins,
      },
    ],
  },
] as const;