
export type AttendanceStatus = "Present" | "Late" | "Absent";

export type CheckoutMethod = "manual" | "automatic" | null;

export interface Attendance {
    id: string;
    memberId: string;
    memberName: string;
    memberEmail: string;
    date: string;
    checkIn: string;
    checkOut: string;
    status: AttendanceStatus;
    checkoutMethod?: CheckoutMethod;
    notes?: string;

    // False for absent members
    hasRecord: boolean;
}

export interface TodayAttendanceSummary {
    date: string;
    totalMembers: number;
    present: number;
    absent: number;
}
