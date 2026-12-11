import type { ReactNode } from "react";
import {
    ArrowLeft,
    Clock3,
    Dumbbell,
    Flame,
    Pencil,
    Target,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import { Button } from "../../UI/Button";
import ExerciseStatusBadge from "./ExerciseStatusBadge";
import { useExercises } from "./Provider/ExercisesProvider";

export default function ExerciseDetails() {
    const navigate = useNavigate();
    const { exerciseId } = useParams();

    const { getExercise } = useExercises();

    const exercise = exerciseId
        ? getExercise(exerciseId)
        : undefined;

    if (!exercise) {
        return (
            <div className="space-y-5">
                <Button
                    variant="ghost"
                    leftIcon={<ArrowLeft size={17} />}
                    onClick={() => navigate("/admin/exercises")}
                >
                    Back to Exercises
                </Button>

                <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Exercise not found
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        The exercise you're looking for doesn't exist.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button
                    variant="ghost"
                    onClick={() => navigate("/admin/exercises")}
                    leftIcon={<ArrowLeft size={17} />}
                >
                    Back to Exercises
                </Button>

                <Button
                    onClick={() =>
                        navigate(`/admin/exercises/${exercise.id}/edit`)
                    }
                    leftIcon={<Pencil size={16} />}
                >
                    Edit Exercise
                </Button>
            </div>

            {/* Exercise header */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="bg-linear-to-r from-emerald-50 to-white p-6 md:p-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                            <Dumbbell size={30} />
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-2xl font-semibold text-gray-900">
                                    {exercise.name}
                                </h1>
                                <ExerciseStatusBadge
                                    status={exercise.status}
                                />
                            </div>

                            <p className="mt-1 text-sm text-gray-600">
                                {exercise.description}
                            </p>

                            <p className="mt-2 text-xs text-gray-400">
                                Exercise ID: {exercise.id}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 border-t border-gray-100 p-6 sm:grid-cols-3">
                    <Metric
                        icon={<Clock3 size={18} />}
                        label="Duration"
                        value={`${exercise.duration} minutes`}
                    />
                    <Metric
                        icon={<Flame size={18} />}
                        label="Estimated Calories"
                        value={`${exercise.caloriesBurned} kcal`}
                    />
                    <Metric
                        icon={<Target size={18} />}
                        label="Difficulty"
                        value={exercise.difficulty}
                    />
                </div>
            </section>

            {/* Classification */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="mb-5 font-semibold text-gray-900">
                    Exercise Classification
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <InfoItem
                        label="Category"
                        value={exercise.category}
                    />
                    <InfoItem
                        label="Target Muscle Group"
                        value={exercise.muscleGroup}
                    />
                    <InfoItem
                        label="Difficulty Level"
                        value={exercise.difficulty}
                    />
                    <InfoItem
                        label="Created Date"
                        value={exercise.createdAt}
                    />
                </div>
            </section>

            {/* Equipment */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-4 flex items-center gap-2">
                    <Dumbbell size={19} className="text-emerald-600" />
                    <h2 className="font-semibold text-gray-900">
                        Required Equipment
                    </h2>
                </div>

                {exercise.equipment.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {exercise.equipment.map((item) => (
                            <span
                                key={item}
                                className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">
                        No equipment information available.
                    </p>
                )}
            </section>

            {/* Instructions */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="mb-5 font-semibold text-gray-900">
                    Exercise Instructions
                </h2>

                <div className="space-y-4">
                    {exercise.instructions.map((instruction, index) => (
                        <div
                            key={`${index}-${instruction}`}
                            className="flex items-start gap-3"
                        >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-semibold text-emerald-700">
                                {index + 1}
                            </span>

                            <p className="pt-1 text-sm leading-6 text-gray-600">
                                {instruction}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

function Metric({
    icon,
    label,
    value,
}: {
    icon: ReactNode;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                {icon}
            </div>
            <div>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">
                    {value}
                </p>
            </div>
        </div>
    );
}

function InfoItem({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="border-b border-gray-100 pb-3">
            <p className="text-xs text-gray-500">{label}</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
                {value}
            </p>
        </div>
    );
}