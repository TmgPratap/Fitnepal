
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    CalendarDays,
    Clock,
    Dumbbell,
    Pencil,
    UserRound,
    Target,
} from "lucide-react";

import { Button } from "../../UI";
import { useWorkoutPlans } from "./Provider/WorkoutPlansProvider";
import WorkoutPlanStatusBadge from "./WorkoutPlanStatusBadge";

export default function WorkoutPlanDetails() {
    const { planId } = useParams();
    const navigate = useNavigate();

    const {
        isLoading,
        error,
        getPlan,
        refreshPlans,
    } = useWorkoutPlans();

    const plan = planId ? getPlan(planId) : undefined;

    // Loading state
    if (isLoading) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <p className="text-sm text-gray-500">
                    Loading workout plan details...
                </p>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Unable to load workout plan
                </h2>

                <p className="mt-2 text-sm text-red-600">
                    {error}
                </p>

                <div className="mt-4 flex justify-center gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate("/admin/workout-plans")}
                    >
                        Back to Workout Plans
                    </Button>

                    <Button
                        type="button"
                        onClick={() => void refreshPlans()}
                    >
                        Retry
                    </Button>
                </div>
            </div>
        );
    }

    // Not found state
    if (!plan) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Workout plan not found
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    This workout plan may have been deleted or does not exist.
                </p>

                <Link
                    to="/admin/workout-plans"
                    className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700"
                >
                    Back to workout plans
                </Link>
            </div>
        );
    }

    // Group exercises by day
    const exercisesByDay = plan.exercises.reduce<
        Record<string, typeof plan.exercises>
    >((groups, exercise) => {
        if (!groups[exercise.day]) {
            groups[exercise.day] = [];
        }

        groups[exercise.day].push(exercise);

        return groups;
    }, {});

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            {/* Header */}
            <div>
                <button
                    type="button"
                    onClick={() => navigate("/admin/workout-plans")}
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
                >
                    <ArrowLeft size={17} />
                    Back to Workout Plans
                </button>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="text-2xl font-semibold text-gray-900">
                                {plan.name}
                            </h1>

                            <WorkoutPlanStatusBadge status={plan.status} />
                        </div>

                        <p className="mt-2 text-sm text-gray-500">
                            {plan.id} · Created on{" "}
                            {plan.createdAt
                                ? new Date(plan.createdAt).toLocaleDateString()
                                : "Not available"}
                        </p>
                    </div>

                    <Link to={`/admin/workout-plans/${plan.id}/edit`}>
                        <Button>
                            <Pencil size={16} />
                            Edit Workout Plan
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Plan Overview */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                <h2 className="font-semibold text-gray-900">
                    Plan Overview
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                    {plan.description || "No description provided."}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                            <Target size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Workout Goal
                            </p>

                            <p className="mt-1 text-sm font-medium text-gray-900">
                                {plan.goal}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                            <Clock size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Duration
                            </p>

                            <p className="mt-1 text-sm font-medium text-gray-900">
                                {plan.durationWeeks} weeks
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                            <CalendarDays size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Weekly Schedule
                            </p>

                            <p className="mt-1 text-sm font-medium text-gray-900">
                                {plan.daysPerWeek} days per week
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                            <UserRound size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Assigned Trainer
                            </p>

                            <p className="mt-1 text-sm font-medium text-gray-900">
                                {plan.assignedTrainer || "Not assigned"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                    <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                        {plan.difficulty} Level
                    </span>

                    <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
                        {plan.exercises.length} Exercises
                    </span>
                </div>
            </section>

            {/* Exercise Schedule */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Exercise Schedule
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Exercises organized by workout day.
                        </p>
                    </div>

                    <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                        <Dumbbell size={20} />
                    </div>
                </div>

                {Object.keys(exercisesByDay).length === 0 ? (
                    <div className="rounded-lg bg-gray-50 p-6 text-center">
                        <p className="text-sm text-gray-500">
                            No exercises have been added to this workout plan.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {Object.entries(exercisesByDay).map(
                            ([day, exercises]) => (
                                <div
                                    key={day}
                                    className="overflow-hidden rounded-xl border border-gray-200"
                                >
                                    <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-sm font-semibold text-gray-800">
                                                {day}
                                            </h3>

                                            <span className="text-xs text-gray-500">
                                                {exercises.length} exercises
                                            </span>
                                        </div>
                                    </div>

                                    <div className="divide-y divide-gray-100">
                                        {exercises.map((exercise, index) => (
                                            <div
                                                key={exercise.id}
                                                className="flex flex-col justify-between gap-3 px-4 py-4 sm:flex-row sm:items-center"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-sm font-semibold text-emerald-700">
                                                        {index + 1}
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">
                                                            {exercise.exerciseName}
                                                        </p>

                                                        <p className="mt-1 text-xs text-gray-500">
                                                            {exercise.sets} sets ·{" "}
                                                            {exercise.reps} reps
                                                        </p>
                                                    </div>
                                                </div>

                                                <span className="text-xs text-gray-500 sm:text-right">
                                                    {exercise.rest > 0
                                                        ? `${exercise.rest}s rest`
                                                        : "No rest specified"}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                )}
            </section>
        </div>
    );
}
