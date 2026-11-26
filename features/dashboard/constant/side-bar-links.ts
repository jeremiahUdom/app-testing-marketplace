
import {
  LayoutDashboard,
  Search,
  FolderKanban,
} from "lucide-react";

export const SIDEBAR_GROUPS = [
  {
    id: "main",
    label: "Workspace",
    items: [
      {
        id: "dashboard",
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "browse-campaigns",
        title: "Browse Campaigns",
        href: "/campaigns",
        icon: Search,
      },
      {
        id: "my-campaigns",
        title: "My Campaigns",
        href: "/dashboard/campaigns?tab=created&filter=all",
        icon: FolderKanban,
      },
    ],
  },
] as const;
