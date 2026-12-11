
export type MemberStatus = "Active" | "Pending" | "Expired";

export type MembershipPlan = string;

export type Gender = "Male" | "Female" | "Other";

export interface Member {
    id: string;
    name: string;
    email: string;
    phone: string;
    gender: Gender;
    dateOfBirth: string;
    address: string;

    // Membership information
    plan: MembershipPlan;
    planId: string;

    status: MemberStatus;
    joinDate: string;
    expiryDate: string;
    emergencyContact: string;
    notes?: string;
}
