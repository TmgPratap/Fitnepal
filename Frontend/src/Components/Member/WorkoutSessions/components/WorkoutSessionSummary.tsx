import {
    CalendarDays,
    CheckCircle2,
    Clock3,
    Dumbbell,
    Flame,
} from "lucide-react";

import { Card } from "../../../UI";

import type { WorkoutSession } from "../types";

interface WorkoutSessionSummaryProps {
    session: WorkoutSession;
}

export default function WorkoutSessionSummary({
    session,
}: WorkoutSessionSummaryProps) {
    const completedExercises =
        session.exercises.filter(
            (exercise) => exercise.completed
        ).length;

    const totalSets =
        session.exercises.reduce(
            (total, exercise) =>
                total + exercise.sets.length,
            0
        );

    const completedSets =
        session.exercises.reduce(
            (total, exercise) =>
                total +
                exercise.sets.filter(
                    (set) => set.completed
                ).length,
            0
        );

    return (
        <Card>
            <div className="space-y-5">

                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Session Summary
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Overview of your workout performance.
                    </p>
                </div>


                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                    <SummaryItem
                        icon={CalendarDays}
                        label="Date"
                        value={session.sessionDate}
                    />

                    <SummaryItem
                        icon={Clock3}
                        label="Duration"
                        value={`${session.durationMinutes} min`}
                    />

                    <SummaryItem
                        icon={Dumbbell}
                        label="Exercises"
                        value={`${completedExercises}/${session.exercises.length}`}
                    />

                    <SummaryItem
                        icon={Flame}
                        label="Sets"
                        value={`${completedSets}/${totalSets}`}
                    />

                </div>

            </div>
        </Card>
    );
}


interface SummaryItemProps {
    icon: React.ComponentType<{
        className?: string;
    }>;
    label: string;
    value: string;
}

function SummaryItem({
    icon: Icon,
    label,
    value,
}: SummaryItemProps) {
    return (
        <div className="rounded-xl bg-gray-50 p-4">

            <div className="flex items-center gap-2 text-gray-500">
                <Icon className="h-4 w-4" />

                <span className="text-xs">
                    {label}
                </span>
            </div>

            <p className="mt-2 text-lg font-semibold text-gray-900">
                {value}
            </p>

        </div>
    );
}