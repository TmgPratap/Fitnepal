import {
    CalendarDays,
    ChevronRight,
    Dumbbell,
    Target,
    UserRound,
} from "lucide-react";

import {
    Badge,
    Button,
    Card,
} from "../../../UI";

import type { WorkoutPlan } from "../types";

interface WorkoutPlanCardProps {
    plan: WorkoutPlan;
    selected: boolean;
    onSelect: () => void;
}

export default function WorkoutPlanCard({
    plan,
    selected,
    onSelect,
}: WorkoutPlanCardProps) {
    const workoutDays = plan.days.filter(
        (day) => !day.isRestDay
    ).length;

    return (
        <Card
            className={`transition-all duration-200 ${selected
                    ? "border-emerald-500 ring-1 ring-emerald-500"
                    : "hover:border-emerald-200"
                }`}
        >
            <div className="space-y-5">

                <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100">
                        <Dumbbell className="h-5 w-5 text-emerald-600" />
                    </div>

                    <Badge
                        variant={
                            plan.status === "Active"
                                ? "success"
                                : plan.status === "Completed"
                                    ? "info"
                                    : "warning"
                        }
                    >
                        {plan.status}
                    </Badge>
                </div>


                <div>
                    <h3 className="font-semibold text-gray-900">
                        {plan.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                        {plan.description}
                    </p>
                </div>


                <div className="space-y-3">

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <UserRound className="h-4 w-4 text-gray-400" />

                        <span>
                            Trainer:{" "}
                            <span className="font-medium text-gray-900">
                                {plan.trainerName}
                            </span>
                        </span>
                    </div>


                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Target className="h-4 w-4 text-gray-400" />

                        <span>
                            Goal:{" "}
                            <span className="font-medium text-gray-900">
                                {plan.goal}
                            </span>
                        </span>
                    </div>


                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CalendarDays className="h-4 w-4 text-gray-400" />

                        <span>
                            {plan.durationWeeks} weeks
                        </span>
                    </div>

                </div>


                <div className="flex items-center justify-between border-t border-gray-100 pt-4">

                    <div className="text-xs text-gray-500">
                        {workoutDays} workout days / week
                    </div>

                    <Button
                        variant={
                            selected
                                ? "primary"
                                : "secondary"
                        }
                        size="sm"
                        onClick={onSelect}
                    >
                        {selected
                            ? "Selected"
                            : "View Plan"}

                        <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>

                </div>

            </div>
        </Card>
    );
}