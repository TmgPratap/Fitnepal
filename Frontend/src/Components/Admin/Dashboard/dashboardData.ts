
export interface DashboardStat {
    id: string;
    title: string;
    value: string;
    change: string;
    trend: "up" | "down";
    description: string;
}

export interface RevenueData {
    month: string;
    revenue: number;
    expenses: number;
}

export interface MembershipData {
    name: string;
    value: number;
    color: string;
}

export interface RecentMember {
    id: string;
    name: string;
    email: string;
    plan: string;
    joinedDate: string;
    status: "Active" | "Pending" | "Expired";
}

export interface RecentActivity {
    id: string;
    title: string;
    description: string;
    time: string;
    type: "member" | "payment" | "workout" | "membership";
}

export const dashboardStats: DashboardStat[] = [
    {
        id: "total-members",
        title: "Total Members",
        value: "1,248",
        change: "+12.5%",
        trend: "up",
        description: "Compared to last month",
    },
    {
        id: "active-members",
        title: "Active Members",
        value: "1,084",
        change: "+8.2%",
        trend: "up",
        description: "Compared to last month",
    },
    {
        id: "total-trainers",
        title: "Total Trainers",
        value: "24",
        change: "+2",
        trend: "up",
        description: "Compared to last month",
    },
    {
        id: "monthly-revenue",
        title: "Monthly Revenue",
        value: "NPR 8,45,000",
        change: "+15.3%",
        trend: "up",
        description: "Compared to last month",
    },
];

export const revenueData: RevenueData[] = [
    { month: "Jan", revenue: 420000, expenses: 180000 },
    { month: "Feb", revenue: 480000, expenses: 200000 },
    { month: "Mar", revenue: 520000, expenses: 210000 },
    { month: "Apr", revenue: 460000, expenses: 190000 },
    { month: "May", revenue: 610000, expenses: 250000 },
    { month: "Jun", revenue: 580000, expenses: 230000 },
    { month: "Jul", revenue: 680000, expenses: 270000 },
    { month: "Aug", revenue: 720000, expenses: 290000 },
    { month: "Sep", revenue: 650000, expenses: 260000 },
    { month: "Oct", revenue: 760000, expenses: 310000 },
    { month: "Nov", revenue: 845000, expenses: 325000 },
    { month: "Dec", revenue: 900000, expenses: 350000 },
];

export const membershipData: MembershipData[] = [
    { name: "Active", value: 1084, color: "#059669" },
    { name: "Expired", value: 124, color: "#F59E0B" },
    { name: "Pending", value: 40, color: "#3B82F6" },
];

export const recentMembers: RecentMember[] = [
    {
        id: "FT001",
        name: "Aarav Sharma",
        email: "aarav@example.com",
        plan: "Premium",
        joinedDate: "Nov 28, 2026",
        status: "Active",
    },
    {
        id: "FT002",
        name: "Priya Thapa",
        email: "priya@example.com",
        plan: "Standard",
        joinedDate: "Nov 27, 2026",
        status: "Active",
    },
    {
        id: "FT003",
        name: "Suman Karki",
        email: "suman@example.com",
        plan: "Basic",
        joinedDate: "Nov 26, 2026",
        status: "Pending",
    },
    {
        id: "FT004",
        name: "Anisha Rai",
        email: "anisha@example.com",
        plan: "Premium",
        joinedDate: "Nov 25, 2026",
        status: "Active",
    },
    {
        id: "FT005",
        name: "Bibek Gurung",
        email: "bibek@example.com",
        plan: "Standard",
        joinedDate: "Nov 24, 2026",
        status: "Expired",
    },
];

export const recentActivities: RecentActivity[] = [
    {
        id: "A001",
        title: "New member registered",
        description: "Aarav Sharma joined the Premium plan.",
        time: "10 minutes ago",
        type: "member",
    },
    {
        id: "A002",
        title: "Payment received",
        description: "NPR 4,500 received from Priya Thapa.",
        time: "35 minutes ago",
        type: "payment",
    },
    {
        id: "A003",
        title: "Workout plan created",
        description: "A new workout plan was assigned to a member.",
        time: "1 hour ago",
        type: "workout",
    },
    {
        id: "A004",
        title: "Membership renewed",
        description: "Anisha Rai renewed her Premium membership.",
        time: "2 hours ago",
        type: "membership",
    },
];
