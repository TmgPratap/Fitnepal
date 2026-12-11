import {
    CheckCircle2,
    Clock3,
    Dumbbell,
} from "lucide-react";

import { useState } from "react";

import {
    Button,
    Card,
    Input,
} from "../../../UI";

import type {
    SessionExercise,
} from "../types";

interface ExerciseLogCardProps {
    exercise: SessionExercise;
    onUpdateSet: (
        setId: number,
        reps: number | null,
        weight: number | null
    ) => void;
    onComplete: () => void;
}

export default function ExerciseLogCard({
    exercise,
    onUpdateSet,
    onComplete,
}: ExerciseLogCardProps) {
    return (
        <Card>
            <div className="space-y-5">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                    <div className="flex items-start gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                            <Dumbbell className="h-5 w-5 text-emerald-600" />
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900">
                                {exercise.exerciseName}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                {exercise.muscleGroup} •{" "}
                                {exercise.equipment}
                            </p>
                        </div>

                    </div>


                    {exercise.completed && (
                        <div className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                            <CheckCircle2 className="h-4 w-4" />

                            Completed
                        </div>
                    )}

                </div>


                <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-xs font-medium text-gray-700">
                        Instructions
                    </p>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                        {exercise.instructions}
                    </p>
                </div>


                <div className="overflow-x-auto">
                    <table className="w-full min-w-150 text-left">

                        <thead>
                            <tr className="border-b border-gray-200 text-xs text-gray-500">
                                <th className="px-3 py-3 font-medium">
                                    Set
                                </th>

                                <th className="px-3 py-3 font-medium">
                                    Target Reps
                                </th>

                                <th className="px-3 py-3 font-medium">
                                    Actual Reps
                                </th>

                                <th className="px-3 py-3 font-medium">
                                    Weight (kg)
                                </th>

                                <th className="px-3 py-3 font-medium">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {exercise.sets.map((set) => (
                                <SetRow
                                    key={set.id}
                                    set={set}
                                    onUpdate={(
                                        reps,
                                        weight
                                    ) =>
                                        onUpdateSet(
                                            set.id,
                                            reps,
                                            weight
                                        )
                                    }
                                />
                            ))}

                        </tbody>

                    </table>
                </div>


                {!exercise.completed && (
                    <div className="flex justify-end border-t border-gray-100 pt-4">

                        <Button
                            variant="primary"
                            size="sm"
                            onClick={onComplete}
                        >
                            <CheckCircle2 className="mr-2 h-4 w-4" />

                            Complete Exercise
                        </Button>

                    </div>
                )}

            </div>
        </Card>
    );
}


interface SetRowProps {
    set: SessionExercise["sets"][number];
    onUpdate: (
        reps: number | null,
        weight: number | null
    ) => void;
}

function SetRow({
    set,
    onUpdate,
}: SetRowProps) {
    const [reps, setReps] = useState(
        set.actualReps?.toString() ?? ""
    );

    const [weight, setWeight] = useState(
        set.actualWeight?.toString() ?? ""
    );

    const handleRepsChange = (
        value: string
    ) => {
        setReps(value);

        const parsed =
            value === ""
                ? null
                : Number(value);

        onUpdate(
            Number.isNaN(parsed)
                ? null
                : parsed,
            weight === ""
                ? null
                : Number(weight)
        );
    };

    const handleWeightChange = (
        value: string
    ) => {
        setWeight(value);

        const parsed =
            value === ""
                ? null
                : Number(value);

        onUpdate(
            reps === ""
                ? null
                : Number(reps),
            Number.isNaN(parsed)
                ? null
                : parsed
        );
    };

    return (
        <tr>
            <td className="px-3 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-700">
                    {set.setNumber}
                </span>
            </td>

            <td className="px-3 py-3 text-sm text-gray-600">
                {set.targetReps}
            </td>

            <td className="px-3 py-3">
                <Input
                    type="number"
                    min="0"
                    value={reps}
                    onChange={(event) =>
                        handleRepsChange(
                            event.target.value
                        )
                    }
                    placeholder="Reps"
                />
            </td>

            <td className="px-3 py-3">
                <Input
                    type="number"
                    min="0"
                    step="0.5"
                    value={weight}
                    onChange={(event) =>
                        handleWeightChange(
                            event.target.value
                        )
                    }
                    placeholder="kg"
                />
            </td>

            <td className="px-3 py-3">
                {set.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                    <Clock3 className="h-5 w-5 text-gray-300" />
                )}
            </td>
        </tr>
    );
}