import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    CalendarCheck,
    CalendarClock,
    CheckCircle2,
    PlayCircle,
} from "lucide-react";

import WorkoutSessionToolbar from "./WorkoutSessionToolbar";
import WorkoutSessionTable from "./WorkoutSessionTable";
import { useWorkoutSessions } from "./Provider/WorkoutSessionsProvider";

import { useToast, ConfirmDeleteModal } from "../../UI";
import type { WorkoutSession } from "./workoutSessionTypes";

const PAGE_SIZE = 6;

function StatCard({
    title,
    value,
    icon: Icon,
    color,
}: {
    title: string;
    value: number;
    icon: typeof CalendarCheck;
    color: string;
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{title}</p>
                <div className={`rounded-lg p-2 ${color}`}>
                    <Icon size={19} />
                </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );
}

export default function WorkoutSessionList() {
    const navigate = useNavigate();
    const { sessions, deleteSession } = useWorkoutSessions();
    const { showToast } = useToast();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [page, setPage] = useState(1);
    const [selectedSession, setSelectedSession] =
        useState<WorkoutSession | null>(null);

    const filteredSessions = useMemo(() => {
        return sessions.filter((session) => {
            const searchMatch = [
                session.title,
                session.id,
                session.trainerName,
                session.location,
            ]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase());

            const statusMatch =
                status === "All" || session.status === status;

            return searchMatch && statusMatch;
        });
    }, [sessions, search, status]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredSessions.length / PAGE_SIZE)
    );

    const currentPage = Math.min(page, totalPages);

    const paginatedSessions = filteredSessions.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    const stats = [
        {
            title: "Total Sessions",
            value: sessions.length,
            icon: CalendarCheck,
            color: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Scheduled",
            value: sessions.filter((s) => s.status === "Scheduled").length,
            icon: CalendarClock,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "In Progress",
            value: sessions.filter((s) => s.status === "In Progress").length,
            icon: PlayCircle,
            color: "bg-amber-50 text-amber-600",
        },
        {
            title: "Completed",
            value: sessions.filter((s) => s.status === "Completed").length,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
        },
    ];

    const handleDelete = () => {
        if (!selectedSession) return;

        deleteSession(selectedSession.id);

        showToast({
            title: "Session deleted",
            message: `${selectedSession.title} has been deleted successfully.`,
            variant: "success",
        });

        setSelectedSession(null);
    };

    return (
        <div className="space-y-6">
            <div>
                <p className="text-sm font-medium text-emerald-600">
                    Training Management
                </p>
                <h1 className="mt-1 text-2xl font-bold text-gray-900">
                    Workout Sessions
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Schedule, manage, and track your gym training sessions.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 p-5">
                    <WorkoutSessionToolbar
                        search={search}
                        setSearch={(value) => {
                            setSearch(value);
                            setPage(1);
                        }}
                        status={status}
                        setStatus={(value) => {
                            setStatus(value);
                            setPage(1);
                        }}
                        onAdd={() => navigate("/admin/workout-sessions/new")}
                    />
                </div>

                <WorkoutSessionTable
                    sessions={paginatedSessions}
                    onView={(session) =>
                        navigate(`/admin/workout-sessions/${session.id}`)
                    }
                    onEdit={(session) =>
                        navigate(
                            `/admin/workout-sessions/${session.id}/edit`
                        )
                    }
                    onDelete={setSelectedSession}
                />

                <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                        Showing{" "}
                        {filteredSessions.length === 0
                            ? 0
                            : (currentPage - 1) * PAGE_SIZE + 1}
                        {"–"}
                        {Math.min(currentPage * PAGE_SIZE, filteredSessions.length)}{" "}
                        of {filteredSessions.length} sessions
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => setPage((p) => p - 1)}
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>
                        <span className="px-2 text-sm text-gray-600">
                            {currentPage} / {totalPages}
                        </span>
                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() => setPage((p) => p + 1)}
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <ConfirmDeleteModal
                open={!!selectedSession}
                onClose={() => setSelectedSession(null)}
                onConfirm={handleDelete}
                itemType="Workout Session"
                itemName={selectedSession?.title}
            />
        </div>
    );
}