
import { Clock3, Eye } from "lucide-react";
import { Link } from "react-router-dom";

import type { Attendance } from "./attendanceTypes";
import AttendanceStatusBadge from "./AttendanceStatusBadge";

interface AttendanceTableProps {
    records: Attendance[];
}

export default function AttendanceTable({
    records,
}: AttendanceTableProps) {
    if (records.length === 0) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                    <Clock3 size={22} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-gray-900">
                    No attendance records found
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Try changing your filters.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-212.5 text-left">
                    <thead className="bg-gray-50">
                        <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            <th className="px-5 py-4">Member</th>
                            <th className="px-5 py-4">Date</th>
                            <th className="px-5 py-4">Check In</th>
                            <th className="px-5 py-4">Check Out</th>
                            <th className="px-5 py-4">Status</th>
                            <th className="px-5 py-4 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {records.map((record) => (
                            <tr
                                key={record.id}
                                className="transition hover:bg-gray-50/70"
                            >
                                <td className="px-5 py-4">
                                    <div className="font-medium text-gray-900">
                                        {record.memberName}
                                    </div>

                                    <div className="mt-1 text-xs text-gray-500">
                                        {record.memberEmail}
                                    </div>
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {record.date}
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {record.checkIn || "—"}
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {record.checkOut || "Not checked out"}
                                </td>

                                <td className="px-5 py-4">
                                    <AttendanceStatusBadge
                                        status={record.status}
                                    />
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex items-center justify-end">
                                        {record.hasRecord ? (
                                            <Link
                                                to={`/admin/attendance/${record.id}`}
                                                title="View details"
                                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                            >
                                                <Eye size={17} />
                                            </Link>
                                        ) : (
                                            <span className="text-xs text-gray-400">
                                                No record
                                            </span>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
                Showing {records.length} attendance records
            </div>
        </div>
    );
}
