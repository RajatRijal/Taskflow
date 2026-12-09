import {
  LayoutDashboard,
  CheckSquare,
  Folder,
  CalendarDays,
  Settings,
  Headset
} from "lucide-react";

export const navigation = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Tasks",
    path: "/tasks",
    icon: CheckSquare,
  },
  {
    title: "Projects",
    path: "/projects",
    icon: Folder,
  },
  {
    title: "Calendar",
    path: "/calendar",
    icon: CalendarDays,
  },
  {
    title:" Settings",
    path: "/settings",
    icon: Settings,
  },
  {
    title: "Help & Support",
    path: "/help",
    icon: Headset,

  }
];