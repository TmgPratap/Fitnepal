
export type ReportDateRange = "30d" | "90d" | "6m" | "12m";

export interface MonthlyReport {
    month: string;
    revenue: number;
    members: number;
    attendance: number;
}

export interface MembershipDistribution {
    plan: string;
    members: number;
}

export interface TrainerPerformance {
    name: string;
    sessions: number;
    members: number;
    rating: number;
}

export interface ReportSummary {
    totalRevenue: number;
    totalMembers: number;
    averageAttendance: number;
    totalSessions: number;
}