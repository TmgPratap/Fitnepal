
import { apiClient } from "./apiClient";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type AttendanceStatus = "Present" | "Late" | "Absent";

export type CheckoutMethod = "manual" | "automatic" | null;

export interface AttendanceRecord {
    id: number;
    member_id: number;
    member_name: string;
    member_email: string;

    attendance_date: string;

    check_in_time: string | null;
    check_out_time: string | null;

    checkout_method?: CheckoutMethod;

    status: AttendanceStatus;
    notes: string;

    created_at: string;
    updated_at: string;
}

export interface AttendanceActionResponse {
    message: string;
    attendance: AttendanceRecord;
}

export interface AdminTodayAttendanceRecord {
    member_id: number;
    member_name: string;
    member_email: string;
    date: string;
    status: "Present" | "Absent";
    check_in_time: string | null;
    check_out_time: string | null;
}

export interface AdminTodayAttendanceResponse {
    date: string;
    total_members: number;
    present: number;
    absent: number;
    attendance: AdminTodayAttendanceRecord[];
}

export interface AdminAttendanceParams {
    date?: string;
    member?: number | string;
    status?: AttendanceStatus;
}

export interface MyAttendanceParams {
    from?: string;
    to?: string;
}

/* -------------------------------------------------------------------------- */
/* Member Check In                                                            */
/* -------------------------------------------------------------------------- */

export async function checkInMember(): Promise<AttendanceActionResponse> {
    const response =
        await apiClient.post<AttendanceActionResponse>(
            "/attendance/check-in/"
        );

    return response.data;
}

/* -------------------------------------------------------------------------- */
/* Member Check Out                                                           */
/* -------------------------------------------------------------------------- */

export async function checkOutMember(): Promise<AttendanceActionResponse> {
    const response =
        await apiClient.post<AttendanceActionResponse>(
            "/attendance/check-out/"
        );

    return response.data;
}

/* -------------------------------------------------------------------------- */
/* Get My Attendance                                                          */
/* -------------------------------------------------------------------------- */

export async function getMyAttendance(
    params?: MyAttendanceParams
): Promise<AttendanceRecord[]> {
    const response = await apiClient.get<AttendanceRecord[]>(
        "/attendance/me/",
        { params }
    );

    return response.data;
}

/* -------------------------------------------------------------------------- */
/* Admin: Get Attendance Records                                              */
/* -------------------------------------------------------------------------- */

export async function getAdminAttendance(
    params?: AdminAttendanceParams
): Promise<AttendanceRecord[]> {
    const response = await apiClient.get<AttendanceRecord[]>(
        "/attendance/",
        { params }
    );

    return response.data;
}

/* -------------------------------------------------------------------------- */
/* Admin: Get Today's Attendance                                              */
/* -------------------------------------------------------------------------- */

export async function getTodayAttendance(): Promise<AdminTodayAttendanceResponse> {
    const response =
        await apiClient.get<AdminTodayAttendanceResponse>(
            "/attendance/today/"
        );

    return response.data;
}

/* -------------------------------------------------------------------------- */
/* Get Gym Schedule                                                           */
/* -------------------------------------------------------------------------- */

export async function getGymSchedule(): Promise<unknown> {
    const response = await apiClient.get<unknown>(
        "/attendance/schedule/"
    );

    return response.data;
}
