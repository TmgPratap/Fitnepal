import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    MapPin,
    Pencil,
    UserRound,
    Users,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";
import { useWorkoutSessions } from "./Provider/WorkoutSessionsProvider";
import WorkoutSessionStatusBadge from "./WorkoutSessionStatusBadge";

function DetailItem({
    label,
    value,
    icon: Icon,
}: {
    label: string;
    value: string;
    icon?: typeof CalendarDays;
}) {
    return (
        <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                {label}
            </p>
            <div className="mt-2 flex items-center gap-2 text-sm font-medium text-gray-800">
                {Icon && <Icon size={16} className="text-gray-400" />}
                {value || "—"}
            </div>
        </div>
    );
}

export default function WorkoutSessionDetails() {
    const navigate = useNavigate();
    const { sessionId } = useParams();

    const { getSession } = useWorkoutSessions();

    const session = sessionId ? getSession(sessionId) : undefined;

    if (!session) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Session not found
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    This workout session may have been deleted.
                </p>
                <button
                    type="button"
                    onClick={() => navigate("/admin/workout-sessions")}
                    className="mt-5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    Back to Sessions
                </button>
            </div>
        );
    }

    const formattedDate = new Date(
        `${session.date}T00:00:00`
    ).toLocaleDateString("en-NP", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    const [hours, minutes] = session.startTime.split(":").map(Number);
    const time = new Date();
    time.setHours(hours, minutes);

    const formattedTime = time.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
    });

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <button
                type="button"
                onClick={() => navigate("/admin/workout-sessions")}
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900"
            >
                <ArrowLeft size={17} />
                Back to Workout Sessions
            </button>

            <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                    <div className="flex flex-wrap items-center gap-3">
                        <h1 className="text-2xl font-bold text-gray-900">
                            {session.title}
                        </h1>
                        <WorkoutSessionStatusBadge status={session.status} />
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                        Session ID: {session.id}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            `/admin/workout-sessions/${session.id}/edit`
                        )
                    }
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    <Pencil size={16} />
                    Edit Session
                </button>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="space-y-5 lg:col-span-2">
                    <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                        <h2 className="font-semibold text-gray-900">
                            Session Information
                        </h2>

                        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <DetailItem
                                label="Session Date"
                                value={formattedDate}
                                icon={CalendarDays}
                            />
                            <DetailItem
                                label="Start Time"
                                value={formattedTime}
                                icon={Clock3}
                            />
                            <DetailItem
                                label="Duration"
                                value={`${session.durationMinutes} minutes`}
                                icon={Clock3}
                            />
                            <DetailItem
                                label="Trainer"
                                value={session.trainerName}
                                icon={UserRound}
                            />
                            <DetailItem
                                label="Location"
                                value={session.location}
                                icon={MapPin}
                            />
                            <DetailItem
                                label="Created At"
                                value={session.createdAt}
                                icon={CalendarDays}
                            />
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                        <h2 className="font-semibold text-gray-900">
                            Description
                        </h2>
                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                            {session.description || "No description provided."}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                        <Users size={19} className="text-emerald-600" />
                        <h2 className="font-semibold text-gray-900">
                            Enrollment
                        </h2>
                    </div>

                    <p className="mt-6 text-3xl font-bold text-gray-900">
                        {session.enrolled}
                        <span className="text-base font-normal text-gray-400">
                            {" "}
                            / {session.capacity}
                        </span>
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                        Enrolled participants
                    </p>

                    <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-gray-100">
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

                    <div className="mt-4 flex justify-between text-sm">
                        <span className="text-gray-500">Available spots</span>
                        <span className="font-semibold text-gray-900">
                            {Math.max(
                                session.capacity - session.enrolled,
                                0
                            )}
                        </span>
                    </div>

                    <div className="mt-5 border-t border-gray-100 pt-4">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Enrollment rate
                        </p>
                        <p className="mt-1 text-xl font-semibold text-emerald-600">
                            {Math.round(
                                (session.enrolled /
                                    Math.max(session.capacity, 1)) *
                                100
                            )}
                            %
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}