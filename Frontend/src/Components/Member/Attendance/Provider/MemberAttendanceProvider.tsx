
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import {
    checkInMember,
    checkOutMember,
    getMyAttendance,
    type AttendanceRecord,
} from "../../../../Services/api/attendanceApi";

type MemberAttendanceContextType = {
    attendance: AttendanceRecord[];
    todayAttendance: AttendanceRecord | null;
    isCheckedIn: boolean;
    hasCheckedOut: boolean;
    isLoading: boolean;
    isSubmitting: boolean;
    error: string | null;
    checkIn: () => Promise<void>;
    checkOut: () => Promise<void>;
    refreshAttendance: () => Promise<void>;
};

const MemberAttendanceContext =
    createContext<MemberAttendanceContextType | undefined>(undefined);

function getKathmanduDate() {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kathmandu",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());
}

function getErrorMessage(error: unknown) {
    const apiError = error as {
        response?: {
            data?: {
                detail?: string;
                message?: string;
            };
        };
    };

    return (
        apiError.response?.data?.detail ||
        apiError.response?.data?.message ||
        "Something went wrong. Please try again."
    );
}

export function MemberAttendanceProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const refreshAttendance = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const records = await getMyAttendance();
            setAttendance(records);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        void refreshAttendance();
    }, [refreshAttendance]);

    const todayAttendance = useMemo(() => {
        const today = getKathmanduDate();

        return (
            attendance.find(
                (record) => record.attendance_date === today
            ) ?? null
        );
    }, [attendance]);

    const isCheckedIn = Boolean(
        todayAttendance?.check_in_time &&
        !todayAttendance.check_out_time
    );

    const hasCheckedOut = Boolean(
        todayAttendance?.check_in_time &&
        todayAttendance.check_out_time
    );

    const checkIn = useCallback(async () => {
        setIsSubmitting(true);
        setError(null);

        try {
            const response = await checkInMember();

            setAttendance((previous) => [
                response.attendance,
                ...previous.filter(
                    (record) => record.id !== response.attendance.id
                ),
            ]);
        } catch (err) {
            setError(getErrorMessage(err));
            throw err;
        } finally {
            setIsSubmitting(false);
        }
    }, []);

    const checkOut = useCallback(async () => {
        setIsSubmitting(true);
        setError(null);

        try {
            const response = await checkOutMember();

            setAttendance((previous) =>
                previous.map((record) =>
                    record.id === response.attendance.id
                        ? response.attendance
                        : record
                )
            );
        } catch (err) {
            setError(getErrorMessage(err));
            throw err;
        } finally {
            setIsSubmitting(false);
        }
    }, []);

    const value = useMemo(
        () => ({
            attendance,
            todayAttendance,
            isCheckedIn,
            hasCheckedOut,
            isLoading,
            isSubmitting,
            error,
            checkIn,
            checkOut,
            refreshAttendance,
        }),
        [
            attendance,
            todayAttendance,
            isCheckedIn,
            hasCheckedOut,
            isLoading,
            isSubmitting,
            error,
            checkIn,
            checkOut,
            refreshAttendance,
        ]
    );

    return (
        <MemberAttendanceContext.Provider value={value}>
            {children}
        </MemberAttendanceContext.Provider>
    );
}

export function useMemberAttendance() {
    const context = useContext(MemberAttendanceContext);

    if (!context) {
        throw new Error(
            "useMemberAttendance must be used within MemberAttendanceProvider"
        );
    }

    return context;
}
