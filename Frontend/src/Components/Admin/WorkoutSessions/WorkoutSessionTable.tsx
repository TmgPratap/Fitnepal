import {
    CalendarDays,
    Clock3,
    Eye,
    Pencil,
    Trash2,
    Users,
} from "lucide-react";

import type { WorkoutSession } from "./workoutSessionTypes";
import WorkoutSessionStatusBadge from "./WorkoutSessionStatusBadge";

interface WorkoutSessionTableProps {
    sessions: WorkoutSession[];
    onView: (session: WorkoutSession) => void;
    onEdit: (session: WorkoutSession) => void;
    onDelete: (session: WorkoutSession) => void;
}

export default function WorkoutSessionTable({
    sessions,
    onView,
    onEdit,
    onDelete,
}: WorkoutSessionTableProps) {
    const formatDate = (date: string) =>
        new Date(`${date}T00:00:00`).toLocaleDateString("en-NP", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });

    const formatTime = (time: string) => {
        const [hours, minutes] = time.split(":").map(Number);
        const date = new Date();
        date.setHours(hours, minutes);

        return date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
        });
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-212.5 text-left">
                <thead className="border-b border-gray-100 bg-gray-50/80">
                    <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        <th className="px-5 py-4">Session</th>
                        <th className="px-5 py-4">Date & Time</th>
                        <th className="px-5 py-4">Trainer</th>
                        <th className="px-5 py-4">Enrollment</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                    {sessions.map((session) => (
                        <tr
                            key={session.id}
                            className="transition hover:bg-gray-50/70"
                        >
                            <td className="px-5 py-4">
                                <p className="text-sm font-semibold text-gray-900">
                                    {session.title}
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    {session.id} · {session.location}
                                </p>
                            </td>

                            <td className="px-5 py-4">
                                <div className="flex items-center gap-2 text-sm text-gray-700">
                                    <CalendarDays
                                        size={15}
                                        className="text-gray-400"
                                    />
                                    {formatDate(session.date)}
                                </div>
                                <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                                    <Clock3
                                        size={14}
                                        className="text-gray-400"
                                    />
                                    {formatTime(session.startTime)} ·{" "}
                                    {session.durationMinutes} min
                                </div>
                            </td>

                            <td className="px-5 py-4 text-sm text-gray-700">
                                {session.trainerName}
                            </td>

                            <td className="px-5 py-4">
                                <div className="flex items-center gap-2 text-sm text-gray-700">
                                    <Users
                                        size={15}
                                        className="text-gray-400"
                                    />
                                    {session.enrolled}/{session.capacity}
                                </div>
                                <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-gray-100">
                                    <div
                                        className="h-full rounded-full bg-emerald-500"
                                        style={{
                                            width: `${Math.min(
                                                (session.enrolled /
                                                    Math.max(session.capacity, 1)) *
                                                100,
                                                100
                                            )}%`,
                                        }}
                                    />
                                </div>
                            </td>

                            <td className="px-5 py-4">
                                <WorkoutSessionStatusBadge
                                    status={session.status}
                                />
                            </td>

                            <td className="px-5 py-4">
                                <div className="flex justify-end gap-1">
                                    <button
                                        type="button"
                                        title="View session"
                                        onClick={() => onView(session)}
                                        className="rounded-lg p-2 text-gray-500 hover:bg-emerald-50 hover:text-emerald-700"
                                    >
                                        <Eye size={17} />
                                    </button>
                                    <button
                                        type="button"
                                        title="Edit session"
                                        onClick={() => onEdit(session)}
                                        className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-700"
                                    >
                                        <Pencil size={16} />
                                    </button>
                                    <button
                                        type="button"
                                        title="Delete session"
                                        onClick={() => onDelete(session)}
                                        className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}

                    {sessions.length === 0 && (
                        <tr>
                            <td
                                colSpan={6}
                                className="px-5 py-14 text-center"
                            >
                                <CalendarDays
                                    size={32}
                                    className="mx-auto text-gray-300"
                                />
                                <p className="mt-3 text-sm font-medium text-gray-700">
                                    No workout sessions found
                                </p>
                                <p className="mt-1 text-sm text-gray-500">
                                    Try changing your search or filters.
                                </p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}