
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    getAdminAttendance,
    getTodayAttendance,
    type AttendanceRecord,
    type AdminTodayAttendanceRecord,
} from "../../../../Services/api/attendanceApi";

import { getApiErrorMessage } from "../../../../Services/api/getApiErrorMessage";

import type {
    Attendance,
    TodayAttendanceSummary,
} from "../attendanceTypes";

/* -------------------------------------------------------------------------- */
/* API Mapping                                                                */
/* -------------------------------------------------------------------------- */

function formatTime(value: string | null): string {
    if (!value) return "";

    return value.slice(0, 5);
}

function mapAttendanceRecord(
    record: AttendanceRecord
): Attendance {
    return {
        id: String(record.id),
        memberId: String(record.member_id),
        memberName: record.member_name || "Unknown Member",
        memberEmail: record.member_email,
        date: record.attendance_date,
        checkIn: formatTime(record.check_in_time),
        checkOut: formatTime(record.check_out_time),
        status: record.status,
        checkoutMethod: record.checkout_method ?? null,
        notes: record.notes,
        hasRecord: true,
    };
}

function mapTodayAttendance(
    record: AdminTodayAttendanceRecord
): Attendance {
    return {
        // Synthetic ID: absent members have no attendance database ID.
        id: record.status === "Absent"
            ? `absent-${record.member_id}`
            : "",
        memberId: String(record.member_id),
        memberName: record.member_name || "Unknown Member",
        memberEmail: record.member_email,
        date: record.date,
        checkIn: formatTime(record.check_in_time),
        checkOut: formatTime(record.check_out_time),
        status: record.status,
        hasRecord: record.status === "Present",
    };
}

/* -------------------------------------------------------------------------- */
/* Context                                                                    */
/* -------------------------------------------------------------------------- */

interface AttendanceContextType {
    attendance: Attendance[];
    todayAttendance: Attendance[];
    todaySummary: TodayAttendanceSummary | null;

    isLoading: boolean;
    error: string | null;

    getAttendance: (id: string) => Attendance | undefined;
    refreshAttendance: () => Promise<void>;
}

const AttendanceContext = createContext<
    AttendanceContextType | undefined
>(undefined);

/* -------------------------------------------------------------------------- */
/* Provider                                                                   */
/* -------------------------------------------------------------------------- */

export function AttendanceProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [attendance, setAttendance] = useState<Attendance[]>([]);
    const [todayAttendance, setTodayAttendance] = useState<Attendance[]>([]);
    const [todaySummary, setTodaySummary] =
        useState<TodayAttendanceSummary | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    /* ---------------------------------------------------------------------- */
    /* Fetch Attendance                                                       */
    /* ---------------------------------------------------------------------- */

    const refreshAttendance = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const [recordsResponse, todayResponse] = await Promise.all([
                getAdminAttendance(),
                getTodayAttendance(),
            ]);

            setAttendance(
                recordsResponse.map(mapAttendanceRecord)
            );

            setTodayAttendance(
                todayResponse.attendance.map(mapTodayAttendance)
            );

            setTodaySummary({
                date: todayResponse.date,
                totalMembers: todayResponse.total_members,
                present: todayResponse.present,
                absent: todayResponse.absent,
            });
        } catch (err) {
            const message = getApiErrorMessage(err);
            setError(message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /* ---------------------------------------------------------------------- */
    /* Initial Fetch                                                          */
    /* ---------------------------------------------------------------------- */

    useEffect(() => {
        void refreshAttendance().catch(() => {
            // Error is already stored in provider state.
        });
    }, [refreshAttendance]);

    /* ---------------------------------------------------------------------- */
    /* Get Attendance Record                                                  */
    /* ---------------------------------------------------------------------- */

    const getAttendance = (id: string) => {
        return (
            attendance.find((record) => record.id === id) ??
            todayAttendance.find(
                (record) => record.hasRecord && record.id === id
            )
        );
    };

    return (
        <AttendanceContext.Provider
            value={{
                attendance,
                todayAttendance,
                todaySummary,
                isLoading,
                error,
                getAttendance,
                refreshAttendance,
            }}
        >
            {children}
        </AttendanceContext.Provider>
    );
}

/* -------------------------------------------------------------------------- */
/* Hook                                                                       */
/* -------------------------------------------------------------------------- */

export function useAttendance() {
    const context = useContext(AttendanceContext);

    if (!context) {
        throw new Error(
            "useAttendance must be used inside AttendanceProvider"
        );
    }

    return context;
}
