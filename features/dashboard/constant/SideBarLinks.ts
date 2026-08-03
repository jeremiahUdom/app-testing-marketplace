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
        href: "/campaigns/new",
        icon: Plus,
      },
      {
        id: "my-campaigns",
        title: "My Campaigns",
        href: "/campaigns/mine",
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
      {
        id: "settings",
        title: "Settings",
        href: "/settings",
        icon: Settings,
      },
    ],
  },
] as const;