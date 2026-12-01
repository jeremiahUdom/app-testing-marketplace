import {
  LayoutDashboard,
  Search,
  FolderKanban,
  Users,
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
      {
        id: "joined-campaigns",
        title: "Joined Campaigns",
        href: "/dashboard/joined-campaigns",
        icon: Users,
      },
    ],
  },
] as const;