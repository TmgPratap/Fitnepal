import {
    Clock3,
    Dumbbell,
} from "lucide-react";

import type { WorkoutExercise } from "../types";

interface ExerciseRowProps {
    exercise: WorkoutExercise;
    number: number;
}

export default function ExerciseRow({
    exercise,
    number,
}: ExerciseRowProps) {
    return (
        <div className="p-4 transition-colors duration-200 hover:bg-gray-50">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">

                {/* Number */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-sm font-semibold text-emerald-600">
                    {number}
                </div>


                {/* Exercise information */}
                <div className="min-w-0 flex-1">

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">

                        <div>
                            <h4 className="font-semibold text-gray-900">
                                {exercise.name}
                            </h4>

                            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">

                                <span>
                                    {exercise.muscleGroup}
                                </span>

                                <span className="text-gray-300">
                                    •
                                </span>

                                <span className="flex items-center gap-1">
                                    <Dumbbell className="h-3.5 w-3.5" />
                                    {exercise.equipment}
                                </span>

                            </div>
                        </div>


                        {/* Exercise stats */}
                        <div className="flex flex-wrap gap-2">

                            <div className="rounded-lg bg-gray-50 px-3 py-2 text-center">
                                <p className="text-[11px] text-gray-500">
                                    Sets
                                </p>

                                <p className="font-semibold text-gray-900">
                                    {exercise.sets}
                                </p>
                            </div>


                            <div className="rounded-lg bg-gray-50 px-3 py-2 text-center">
                                <p className="text-[11px] text-gray-500">
                                    Reps
                                </p>

                                <p className="font-semibold text-gray-900">
                                    {exercise.reps}
                                </p>
                            </div>


                            <div className="rounded-lg bg-gray-50 px-3 py-2 text-center">
                                <p className="text-[11px] text-gray-500">
                                    Rest
                                </p>

                                <p className="flex items-center gap-1 font-semibold text-gray-900">
                                    <Clock3 className="h-3.5 w-3.5 text-gray-400" />

                                    {exercise.restSeconds}s
                                </p>
                            </div>

                        </div>

                    </div>


                    {/* Instructions */}
                    <div className="mt-3 rounded-lg bg-gray-50 p-3">

                        <p className="text-xs font-medium text-gray-700">
                            Instructions
                        </p>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                            {exercise.instructions}
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}