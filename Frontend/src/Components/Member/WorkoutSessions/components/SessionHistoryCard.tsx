import {
    CalendarDays,
    CheckCircle2,
    ChevronRight,
    Clock3,
    Dumbbell,
} from "lucide-react";

import {
    Badge,
    Button,
    Card,
} from "../../../UI";

import type { WorkoutSession } from "../types";

interface SessionHistoryCardProps {
    session: WorkoutSession;
    onView: () => void;
}

export default function SessionHistoryCard({
    session,
    onView,
}: SessionHistoryCardProps) {
    const completedExercises =
        session.exercises.filter(
            (exercise) => exercise.completed
        ).length;

    return (
        <Card>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                <div className="flex items-start gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                        <Dumbbell className="h-5 w-5 text-emerald-600" />
                    </div>

                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold text-gray-900">
                                {session.workoutName}
                            </h3>

                            <Badge
                                variant={
                                    session.status ===
                                        "Completed"
                                        ? "success"
                                        : session.status ===
                                            "Cancelled"
                                            ? "danger"
                                            : "warning"
                                }
                            >
                                {session.status}
                            </Badge>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">

                            <span className="flex items-center gap-1.5">
                                <CalendarDays className="h-4 w-4" />

                                {session.sessionDate}
                            </span>

                            <span className="flex items-center gap-1.5">
                                <Clock3 className="h-4 w-4" />

                                {session.durationMinutes} min
                            </span>

                            <span className="flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4" />

                                {completedExercises} exercises
                            </span>

                        </div>
                    </div>

                </div>


                <Button
                    variant="secondary"
                    size="sm"
                    onClick={onView}
                >
                    View Details

                    <ChevronRight className="ml-1 h-4 w-4" />
                </Button>

            </div>
        </Card>
    );
}