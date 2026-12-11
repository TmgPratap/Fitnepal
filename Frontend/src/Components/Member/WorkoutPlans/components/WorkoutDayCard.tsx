import {
    CheckCircle2,
    Dumbbell,
    Moon,
} from "lucide-react";

import { Card } from "../../../UI";

import type { WorkoutDay } from "../types";

import ExerciseRow from "./ExerciseRow";

interface WorkoutDayCardProps {
    day: WorkoutDay;
}

export default function WorkoutDayCard({
    day,
}: WorkoutDayCardProps) {
    if (day.isRestDay) {
        return (
            <Card>
                <div className="flex flex-col items-center justify-center py-12 text-center">

                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                        <Moon className="h-7 w-7 text-blue-500" />
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-gray-900">
                        {day.dayName} — Rest & Recovery
                    </h3>

                    <p className="mt-2 max-w-md text-sm text-gray-500">
                        Take time to recover, stretch, hydrate,
                        and prepare for your next workout.
                    </p>

                </div>
            </Card>
        );
    }


    const totalExercises = day.exercises.length;

    const totalSets = day.exercises.reduce(
        (total, exercise) =>
            total + exercise.sets,
        0
    );

    return (
        <Card>
            <div className="space-y-5">

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <div className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                                <Dumbbell className="h-5 w-5 text-emerald-600" />
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900">
                                    {day.dayName}
                                </h3>

                                <p className="text-sm text-gray-500">
                                    {day.focus}
                                </p>
                            </div>
                        </div>
                    </div>


                    <div className="flex flex-wrap gap-3">

                        <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-600">
                            <Dumbbell className="h-4 w-4 text-gray-400" />

                            {totalExercises} exercises
                        </div>

                        <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-600">
                            <CheckCircle2 className="h-4 w-4 text-gray-400" />

                            {totalSets} sets
                        </div>

                    </div>

                </div>


                {/* Exercises */}
                <div className="divide-y divide-gray-100 rounded-xl border border-gray-200">

                    {day.exercises.map(
                        (exercise, index) => (
                            <ExerciseRow
                                key={exercise.id}
                                exercise={exercise}
                                number={index + 1}
                            />
                        )
                    )}

                </div>

            </div>
        </Card>
    );
}