import {
  ClipboardList,
  CircleCheck,
  Clock,
  AlertCircle,
} from "lucide-react";
export const stats = [
  
  {
    label: "Total Tasks",
    value: 24,
    icon: ClipboardList,
    color: "text-blue-500",
  },
  {
    label: "Completed",
    value: 12,
    icon: CircleCheck,
    color: "text-green-500",
  },
  {
    label: "In Progress",
    value: 8,
    icon: Clock,
    color: "text-amber-500",
  },
  {
    label: "Overdue",
    value: 4,
    icon: AlertCircle,
    color: "text-red-500",
  },
];
