import {
    Award,
    CalendarDays,
    Clock3,
    Dumbbell,
    Target,
    UserRound,
} from "lucide-react";

import { useState } from "react";

import {
    Badge,
    Button,
    Card,
} from "../../UI";

import { useWorkoutPlans } from "./Provider/WorkoutPlansProvider";

import type {
    WorkoutPlan,
} from "./types";

import WorkoutPlanCard from "./components/WorkoutPlanCard";
import WorkoutDayCard from "./components/WorkoutDayCard";


const MEMBER_ID = 1;


export default function MemberWorkoutPlansPage() {
    const {
        getMemberWorkoutPlans,
        getActiveWorkoutPlan,
    } = useWorkoutPlans();

    const memberPlans = getMemberWorkoutPlans(MEMBER_ID);
    const activePlan = getActiveWorkoutPlan(MEMBER_ID);

    const [selectedPlanId, setSelectedPlanId] =
        useState<number | null>(
            activePlan?.id ?? memberPlans[0]?.id ?? null
        );

    const selectedPlan =
        memberPlans.find(
            (plan) => plan.id === selectedPlanId
        ) ?? null;

    const [selectedDayNumber, setSelectedDayNumber] =
        useState<number>(1);

    const selectedDay =
        selectedPlan?.days.find(
            (day) =>
                day.dayNumber === selectedDayNumber
        ) ?? null;


    const handleSelectPlan = (plan: WorkoutPlan) => {
        setSelectedPlanId(plan.id);

        const firstWorkoutDay =
            plan.days.find(
                (day) => !day.isRestDay
            );

        setSelectedDayNumber(
            firstWorkoutDay?.dayNumber ?? 1
        );
    };


    if (memberPlans.length === 0) {
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Workout Plans
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        View and follow your assigned workout plans.
                    </p>
                </div>

                <Card>
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                            <Dumbbell className="h-8 w-8 text-emerald-600" />
                        </div>

                        <h2 className="text-lg font-semibold text-gray-900">
                            No workout plan assigned
                        </h2>

                        <p className="mt-2 max-w-md text-sm text-gray-500">
                            Your trainer has not assigned a workout
                            plan yet. Once a plan is assigned, it
                            will appear here.
                        </p>
                    </div>
                </Card>
            </div>
        );
    }


    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Workout Plans
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Follow your assigned training plan and
                    stay consistent with your workouts.
                </p>
            </div>


            {/* Plan cards */}
            <section>
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            My Plans
                        </h2>

                        <p className="text-sm text-gray-500">
                            Your assigned workout programs
                        </p>
                    </div>
                </div>


                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
                    {memberPlans.map((plan) => (
                        <WorkoutPlanCard
                            key={plan.id}
                            plan={plan}
                            selected={
                                plan.id === selectedPlanId
                            }
                            onSelect={() =>
                                handleSelectPlan(plan)
                            }
                        />
                    ))}
                </div>
            </section>


            {/* Selected plan */}
            {selectedPlan && (
                <section className="space-y-6">

                    {/* Plan overview */}
                    <Card>
                        <div className="space-y-6">

                            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">

                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="text-xl font-bold text-gray-900">
                                            {selectedPlan.name}
                                        </h2>

                                        <Badge
                                            variant={
                                                selectedPlan.status ===
                                                    "Active"
                                                    ? "success"
                                                    : selectedPlan.status ===
                                                        "Completed"
                                                        ? "info"
                                                        : "warning"
                                            }
                                        >
                                            {selectedPlan.status}
                                        </Badge>
                                    </div>

                                    <p className="mt-2 max-w-3xl text-sm text-gray-500">
                                        {selectedPlan.description}
                                    </p>
                                </div>

                                <Button
                                    variant="secondary"
                                    size="sm"
                                >
                                    <CalendarDays className="mr-2 h-4 w-4" />
                                    {selectedPlan.durationWeeks} Weeks
                                </Button>
                            </div>


                            {/* Plan information */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                                            <UserRound className="h-5 w-5 text-emerald-600" />
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Trainer
                                            </p>

                                            <p className="text-sm font-semibold text-gray-900">
                                                {selectedPlan.trainerName}
                                            </p>
                                        </div>
                                    </div>
                                </div>


                                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                                            <Target className="h-5 w-5 text-blue-600" />
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Goal
                                            </p>

                                            <p className="text-sm font-semibold text-gray-900">
                                                {selectedPlan.goal}
                                            </p>
                                        </div>
                                    </div>
                                </div>


                                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
                                            <Award className="h-5 w-5 text-purple-600" />
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Level
                                            </p>

                                            <p className="text-sm font-semibold text-gray-900">
                                                {selectedPlan.experienceLevel}
                                            </p>
                                        </div>
                                    </div>
                                </div>


                                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
                                            <Clock3 className="h-5 w-5 text-orange-600" />
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Duration
                                            </p>

                                            <p className="text-sm font-semibold text-gray-900">
                                                {selectedPlan.durationWeeks} weeks
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </Card>


                    {/* Weekly schedule */}
                    <div>
                        <div className="mb-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Weekly Schedule
                            </h2>

                            <p className="text-sm text-gray-500">
                                Select a workout day to view its exercises.
                            </p>
                        </div>


                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                            {selectedPlan.days.map((day) => (
                                <button
                                    key={day.id}
                                    type="button"
                                    onClick={() =>
                                        setSelectedDayNumber(
                                            day.dayNumber
                                        )
                                    }
                                    className={`rounded-xl border p-3 text-left transition-all duration-200 ${selectedDayNumber ===
                                            day.dayNumber
                                            ? "border-emerald-500 bg-emerald-50 shadow-sm"
                                            : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-gray-50"
                                        }`}
                                >
                                    <p className="text-xs font-medium text-gray-500">
                                        Day {day.dayNumber}
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-900">
                                        {day.dayName}
                                    </p>

                                    <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                                        {day.focus}
                                    </p>

                                    {day.isRestDay ? (
                                        <Badge
                                            variant="info"
                                            className="mt-3"
                                        >
                                            Rest
                                        </Badge>
                                    ) : (
                                        <div className="mt-3 flex items-center gap-1 text-xs font-medium text-emerald-600">
                                            <Dumbbell className="h-3.5 w-3.5" />

                                            {day.exercises.length} exercises
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>


                    {/* Selected day */}
                    {selectedDay && (
                        <WorkoutDayCard
                            day={selectedDay}
                        />
                    )}

                </section>
            )}
        </div>
    );
}