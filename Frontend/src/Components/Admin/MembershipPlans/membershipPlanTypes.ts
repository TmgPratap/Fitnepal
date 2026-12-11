export type MembershipPlanStatus = "Active" | "Inactive";

export type MembershipPlanDuration =
    | "1 Month"
    | "3 Months"
    | "6 Months"
    | "12 Months";

export interface MembershipPlan {
    id: string;
    name: string;
    description: string;
    price: number;
    duration: MembershipPlanDuration;
    features: string[];
    status: MembershipPlanStatus;
    createdAt: string;
}