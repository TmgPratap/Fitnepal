import {
    Activity,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Dumbbell,
    History,
} from "lucide-react";

import {
    useNavigate,
} from "react-router-dom";

import {
    Card,
} from "../../UI";

import {
    useMemberWorkoutSessions,
} from "./Provider/MemberWorkoutSessionsProvider";

import TodayWorkoutCard from "./components/TodayWorkoutCard";
import SessionHistoryCard from "./components/SessionHistoryCard";

const MEMBER_ID = 1;

export default function MemberWorkoutSessionsPage() {
    const navigate = useNavigate();

    const {
        getMemberSessions,
        getInProgressSession,
    } = useMemberWorkoutSessions();

    const sessions =
        getMemberSessions(MEMBER_ID);

    const completedSessions =
        sessions.filter(
            (session) =>
                session.status === "Completed"
        );

    const inProgressSession =
        getInProgressSession(MEMBER_ID);


    const totalWorkoutMinutes =
        completedSessions.reduce(
            (total, session) =>
                total + session.durationMinutes,
            0
        );


    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Workout Sessions
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Complete your workouts and track your training history.
                </p>
            </div>


            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

                <StatCard
                    icon={Dumbbell}
                    label="Completed Workouts"
                    value={completedSessions.length.toString()}
                />

                <StatCard
                    icon={Clock3}
                    label="Training Minutes"
                    value={totalWorkoutMinutes.toString()}
                />

                <StatCard
                    icon={CheckCircle2}
                    label="Completed Sessions"
                    value={completedSessions.length.toString()}
                />

                <StatCard
                    icon={Activity}
                    label="Current Status"
                    value={
                        inProgressSession
                            ? "In Progress"
                            : "Ready"
                    }
                />

            </div>


            {/* Today's workout */}
            <section>

                <div className="mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Today's Workout
                    </h2>

                    <p className="text-sm text-gray-500">
                        Stay consistent with your training plan.
                    </p>
                </div>


                <TodayWorkoutCard
                    workoutName="Chest & Triceps"
                    focus="Upper Body Strength"
                    exerciseCount={3}
                    estimatedMinutes={60}
                    onStart={() =>
                        navigate(
                            "/member/workout-sessions/session"
                        )
                    }
                />

            </section>


            {/* History */}
            <section>

                <div className="mb-4 flex items-center gap-2">
                    <History className="h-5 w-5 text-gray-500" />

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Workout History
                        </h2>

                        <p className="text-sm text-gray-500">
                            Review your completed training sessions.
                        </p>
                    </div>
                </div>


                {completedSessions.length === 0 ? (
                    <Card>
                        <div className="flex flex-col items-center justify-center py-12 text-center">

                            <CalendarDays className="h-8 w-8 text-gray-300" />

                            <h3 className="mt-3 font-semibold text-gray-900">
                                No completed workouts
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Your completed sessions will appear here.
                            </p>

                        </div>
                    </Card>
                ) : (
                    <div className="space-y-3">
                        {completedSessions.map(
                            (session) => (
                                <SessionHistoryCard
                                    key={session.id}
                                    session={session}
                                    onView={() =>
                                        navigate(
                                            `/member/workout-sessions/${session.id}`
                                        )
                                    }
                                />
                            )
                        )}
                    </div>
                )}

            </section>

        </div>
    );
}


interface StatCardProps {
    icon: React.ComponentType<{
        className?: string;
    }>;
    label: string;
    value: string;
}

function StatCard({
    icon: Icon,
    label,
    value,
}: StatCardProps) {
    return (
        <Card>
            <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                    <Icon className="h-5 w-5 text-emerald-600" />
                </div>

                <div className="min-w-0">
                    <p className="truncate text-xs text-gray-500">
                        {label}
                    </p>

                    <p className="mt-1 text-lg font-semibold text-gray-900">
                        {value}
                    </p>
                </div>

            </div>
        </Card>
    );
}