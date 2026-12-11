
import {
    LayoutDashboard,
    Users,
    UserRound,
    CreditCard,
    Dumbbell,
    ClipboardCheck,
    Wallet,
    ChartNoAxesCombined,
    Settings,
    type LucideIcon,
    CalendarDays,
    Wrench,
    Boxes,
    Bell,
} from "lucide-react";

export interface AdminNavItem {
    label: string;
    path: string;
    icon: LucideIcon;
}

export const adminNavigation: AdminNavItem[] = [
    {
        label: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Members",
        path: "/admin/members",
        icon: Users,
    },
    {
        label: "Trainers",
        path: "/admin/trainers",
        icon: UserRound,
    },
    {
        label: "Membership Plans",
        path: "/admin/membership-plans",
        icon: CreditCard,
    },
    {
        label: "Exercises",
        path: "/admin/exercises",
        icon: Dumbbell,
    },
    {
        label: "Attendance",
        path: "/admin/attendance",
        icon: ClipboardCheck,
    },
    {
        label: "Payments",
        path: "/admin/payments",
        icon: Wallet,
    },
    {
        label: "Workout Plans",
        path: "/admin/workout-plans",
        icon: Dumbbell,
    },
    {
        label: "Daily Assignments",
        path: "/admin/daily-assignments",
        icon: CalendarDays,
    },
    {
        label: "Workout Sessions",
        path: "/admin/workout-sessions",
        icon: CalendarDays,
    },
    {
        label: "Equipment Management",
        path: "/admin/equipment",
        icon: Wrench,
    },
    {
        label: "Maintenance",
        path: "/admin/maintenance",
        icon: Wrench,
    },
    {
        label: "Inventory",
        path: "/admin/inventory",
        icon: Boxes,
    },
    {
        label: "Reports",
        path: "/admin/reports",
        icon: ChartNoAxesCombined,
    },
    {
        label: "Notifications",
        path: "/admin/notifications",
        icon: Bell,
    },
    {
        label: "Settings",
        path: "/admin/settings",
        icon: Settings,
    },
];
