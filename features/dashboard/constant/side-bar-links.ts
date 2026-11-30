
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
        id: "created-campaigns",
        title: "Created Campaigns",
        href: "/dashboard/created-campaigns",
        icon: FolderKanban,
      },
    ],
  },
] as const;
