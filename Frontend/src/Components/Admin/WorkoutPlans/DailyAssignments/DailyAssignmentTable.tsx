
import { Link } from "react-router-dom";
import {
    Eye,
    Pencil,
    Trash2,
    CalendarDays,
    UserRound,
    Dumbbell,
} from "lucide-react";

import type { DailyWorkoutAssignment } from "../../../../Services/api/dailyWorkoutAssignmentApi";
import DailyAssignmentStatusBadge from "./DailyAssignmentStatusBadge";

interface DailyAssignmentTableProps {
    assignments: DailyWorkoutAssignment[];
    onDelete: (assignment: DailyWorkoutAssignment) => void;
}

function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export default function DailyAssignmentTable({
    assignments,
    onDelete,
}: DailyAssignmentTableProps) {
    if (assignments.length === 0) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
                    <Dumbbell size={22} />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-gray-900">
                    No workout assignments found
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                    Try changing your filters or create a new assignment.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {[
                                "Member",
                                "Workout Plan",
                                "Trainer",
                                "Scheduled Date",
                                "Exercises",
                                "Status",
                                "Actions",
                            ].map((heading) => (
                                <th
                                    key={heading}
                                    className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
                                >
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {assignments.map((assignment) => (
                            <tr
                                key={assignment.id}
                                className="transition hover:bg-gray-50/70"
                            >
                                <td className="whitespace-nowrap px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                                            <UserRound size={17} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">
                                                {assignment.memberName}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                ID: {assignment.memberId}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-5 py-4">
                                    <p className="max-w-52 truncate text-sm font-medium text-gray-900">
                                        {assignment.workoutPlanName}
                                    </p>
                                </td>

                                <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                                    {assignment.trainerName}
                                </td>

                                <td className="whitespace-nowrap px-5 py-4">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <CalendarDays
                                            size={15}
                                            className="text-gray-400"
                                        />
                                        {formatDate(assignment.scheduledDate)}
                                    </div>
                                </td>

                                <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                                    {assignment.exercises.length} exercises
                                </td>

                                <td className="whitespace-nowrap px-5 py-4">
                                    <DailyAssignmentStatusBadge
                                        status={assignment.status}
                                    />
                                </td>

                                <td className="whitespace-nowrap px-5 py-4">
                                    <div className="flex items-center gap-1">
                                        <Link
                                            to={`/admin/daily-assignments/${assignment.id}`}
                                            title="View assignment"
                                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                                        >
                                            <Eye size={17} />
                                        </Link>

                                        {assignment.status === "Assigned" && (
                                            <Link
                                                to={`/admin/daily-assignments/${assignment.id}/edit`}
                                                title="Edit assignment"
                                                className="rounded-lg p-2 text-gray-500 transition hover:bg-emerald-50 hover:text-emerald-700"
                                            >
                                                <Pencil size={17} />
                                            </Link>
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => onDelete(assignment)}
                                            title="Delete assignment"
                                            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
