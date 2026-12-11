import type { AttendanceStatus } from "./attendanceTypes";

interface AttendanceStatusBadgeProps {
    status: AttendanceStatus;
}

const styles: Record<AttendanceStatus, string> = {
    Present: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Late: "bg-amber-50 text-amber-700 ring-amber-600/20",
    Absent: "bg-red-50 text-red-700 ring-red-600/20",
};

export default function AttendanceStatusBadge({
    status,
}: AttendanceStatusBadgeProps) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
        >
            {status}
        </span>
    );
}