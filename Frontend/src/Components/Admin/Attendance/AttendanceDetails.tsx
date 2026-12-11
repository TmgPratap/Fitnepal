
import {
    ArrowLeft,
    CalendarDays,
    Clock,
    Fingerprint,
    LogIn,
    LogOut,
    User,
    Mail,
    RefreshCw,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { useAttendance } from "./Provider/AttendanceProvider";
import AttendanceStatusBadge from "./AttendanceStatusBadge";

export default function AttendanceDetails() {
    const { attendanceId } = useParams();

    const {
        getAttendance,
        isLoading,
        error,
        refreshAttendance,
    } = useAttendance();

    const record = attendanceId
        ? getAttendance(attendanceId)
        : undefined;

    if (isLoading) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                <RefreshCw
                    size={24}
                    className="mx-auto animate-spin text-emerald-600"
                />

                <p className="mt-3 text-sm text-gray-500">
                    Loading attendance details...
                </p>
            </div>
        );
    }

    if (error || !record || !record.hasRecord) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    {error
                        ? "Unable to load attendance record"
                        : "Attendance record not found"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    {error ||
                        "This record may not exist or may no longer be available."}
                </p>

                {error && (
                    <button
                        type="button"
                        onClick={() => {
                            void refreshAttendance().catch(() => { });
                        }}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700"
                    >
                        <RefreshCw size={15} />
                        Try again
                    </button>
                )}

                <div>
                    <Link
                        to="/admin/attendance"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700"
                    >
                        <ArrowLeft size={16} />
                        Back to Attendance
                    </Link>
                </div>
            </div>
        );
    }

    const details = [
        {
            label: "Member Name",
            value: record.memberName,
            icon: User,
        },
        {
            label: "Member ID",
            value: record.memberId,
            icon: Fingerprint,
        },
        {
            label: "Member Email",
            value: record.memberEmail || "Not available",
            icon: Mail,
        },
        {
            label: "Attendance Date",
            value: record.date,
            icon: CalendarDays,
        },
        {
            label: "Check-in Time",
            value: record.checkIn || "Not recorded",
            icon: LogIn,
        },
        {
            label: "Check-out Time",
            value: record.checkOut || "Not recorded",
            icon: LogOut,
        },
    ];

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <Link
                        to="/admin/attendance"
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                    >
                        <ArrowLeft size={19} />
                    </Link>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Attendance Details
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Record ID: {record.id}
                        </p>
                    </div>
                </div>

                <AttendanceStatusBadge status={record.status} />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm text-gray-500">
                            Member attendance
                        </p>

                        <h2 className="mt-1 text-xl font-semibold text-gray-900">
                            {record.memberName}
                        </h2>
                    </div>

                    <AttendanceStatusBadge status={record.status} />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {details.map((detail) => {
                        const Icon = detail.icon;

                        return (
                            <div
                                key={detail.label}
                                className="flex items-start gap-3"
                            >
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-500">
                                    <Icon size={19} />
                                </div>

                                <div>
                                    <p className="text-xs font-medium text-gray-500">
                                        {detail.label}
                                    </p>

                                    <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                                        {detail.value}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {record.checkoutMethod && (
                    <div className="mt-6 border-t border-gray-100 pt-5">
                        <p className="text-xs font-medium text-gray-500">
                            Checkout Method
                        </p>

                        <p className="mt-1 text-sm font-semibold capitalize text-gray-900">
                            {record.checkoutMethod}
                        </p>
                    </div>
                )}

                {record.notes && (
                    <div className="mt-7 border-t border-gray-100 pt-5">
                        <div className="flex items-center gap-2 text-gray-700">
                            <Clock size={17} />
                            <h3 className="text-sm font-semibold">
                                Notes
                            </h3>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-gray-600">
                            {record.notes}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
