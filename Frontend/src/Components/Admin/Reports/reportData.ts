import type {
    MembershipDistribution,
    MonthlyReport,
    TrainerPerformance,
} from "./reportTypes";

export const monthlyReports: MonthlyReport[] = [
    { month: "Dec", revenue: 185000, members: 82, attendance: 640 },
    { month: "Jan", revenue: 210000, members: 91, attendance: 710 },
    { month: "Feb", revenue: 195000, members: 96, attendance: 690 },
    { month: "Mar", revenue: 235000, members: 105, attendance: 780 },
    { month: "Apr", revenue: 248000, members: 112, attendance: 820 },
    { month: "May", revenue: 225000, members: 118, attendance: 795 },
    { month: "Jun", revenue: 270000, members: 126, attendance: 870 },
    { month: "Jul", revenue: 285000, members: 135, attendance: 920 },
    { month: "Aug", revenue: 260000, members: 142, attendance: 890 },
    { month: "Sep", revenue: 305000, members: 151, attendance: 980 },
    { month: "Oct", revenue: 320000, members: 160, attendance: 1020 },
    { month: "Nov", revenue: 345000, members: 172, attendance: 1080 },
];

export const membershipDistribution: MembershipDistribution[] = [
    { plan: "Basic", members: 48 },
    { plan: "Standard", members: 76 },
    { plan: "Premium", members: 48 },
];

export const trainerPerformance: TrainerPerformance[] = [
    { name: "Rahul Sharma", sessions: 86, members: 18, rating: 4.9 },
    { name: "Priya Gurung", sessions: 78, members: 16, rating: 4.8 },
    { name: "Amit Thapa", sessions: 72, members: 14, rating: 4.7 },
    { name: "Samiksha Poudel", sessions: 65, members: 13, rating: 4.9 },
    { name: "Nischal Rai", sessions: 58, members: 11, rating: 4.6 },
];