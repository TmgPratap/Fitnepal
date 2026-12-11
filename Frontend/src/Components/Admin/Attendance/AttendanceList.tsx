
import { useMemo, useState } from "react";
import {
    CalendarCheck,
    Clock,
    UserCheck,
    UserX,
    RefreshCw,
} from "lucide-react";

import { useAttendance } from "./Provider/AttendanceProvider";
import AttendanceToolbar from "./AttendanceToolbar";
import AttendanceTable from "./AttendanceTable";

function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export default function AttendanceList() {
    const {
        attendance,
        todayAttendance,
        todaySummary,
        isLoading,
        error,
        refreshAttendance,
    } = useAttendance();

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("All");
    const [selectedDate, setSelectedDate] = useState(getToday());

    const isToday = selectedDate === getToday();

    // Use today's summary endpoint for today's records.
    // Use the regular attendance endpoint for historical dates.
    const selectedRecords = useMemo(() => {
        if (isToday) {
            return todayAttendance;
        }

        return attendance.filter(
            (record) => record.date === selectedDate
        );
    }, [isToday, todayAttendance, attendance, selectedDate]);

    const filteredRecords = useMemo(() => {
        return selectedRecords.filter((record) => {
            const search = searchQuery.toLowerCase().trim();

            const matchesSearch =
                record.memberName.toLowerCase().includes(search) ||
                record.memberEmail.toLowerCase().includes(search) ||
                record.memberId.toLowerCase().includes(search);

            const matchesStatus =
                selectedStatus === "All" ||
                record.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });
    }, [selectedRecords, searchQuery, selectedStatus]);

    const presentCount = isToday
        ? todaySummary?.present ?? 0
        : selectedRecords.filter(
              (record) => record.status === "Present"
          ).length;

    const lateCount = isToday
        ? 0
        : selectedRecords.filter(
              (record) => record.status === "Late"
          ).length;

    const absentCount = isToday
        ? todaySummary?.absent ?? 0
        : 0;

    const totalCheckIns = isToday
        ? todaySummary?.present ?? 0
        : selectedRecords.filter(
              (record) => record.checkIn
          ).length;

    const stats = [
        {
            title: "Total Check-ins",
            value: totalCheckIns,
            icon: CalendarCheck,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Present",
            value: presentCount,
            icon: UserCheck,
            color: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Late",
            value: lateCount,
            icon: Clock,
            color: "bg-amber-50 text-amber-600",
        },
        {
            title: "Absent",
            value: absentCount,
            icon: UserX,
            color: "bg-red-50 text-red-600",
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Attendance Management
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Monitor member attendance and daily check-ins.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        void refreshAttendance().catch(() => {});
                    }}
                    disabled={isLoading}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <RefreshCw
                        size={16}
                        className={isLoading ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-gray-200 bg-white p-5"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        {stat.title}
                                    </p>

                                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div
                                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                                >
                                    <Icon size={21} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <AttendanceToolbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
            />

            {error && (
                <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-red-700">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            void refreshAttendance().catch(() => {});
                        }}
                        disabled={isLoading}
                        className="text-sm font-semibold text-red-700 hover:text-red-900 disabled:opacity-50"
                    >
                        Try again
                    </button>
                </div>
            )}

            {isLoading ? (
                <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                    <RefreshCw
                        size={24}
                        className="mx-auto animate-spin text-emerald-600"
                    />

                    <p className="mt-3 text-sm text-gray-500">
                        Loading attendance records...
                    </p>
                </div>
            ) : (
                <AttendanceTable records={filteredRecords} />
            )}
        </div>
    );
}
