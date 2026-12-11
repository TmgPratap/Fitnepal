import {
    ArrowRight,
    CalendarDays,
    Clock3,
    Dumbbell,
    Flame,
} from "lucide-react";

import {
    Badge,
    Button,
    Card,
} from "../../../UI";

interface TodayWorkoutCardProps {
    workoutName: string;
    focus: string;
    exerciseCount: number;
    estimatedMinutes: number;
    onStart: () => void;
}

export default function TodayWorkoutCard({
    workoutName,
    focus,
    exerciseCount,
    estimatedMinutes,
    onStart,
}: TodayWorkoutCardProps) {
    return (
        <Card>
            <div className="space-y-5">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                    <div className="flex items-start gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                            <Dumbbell className="h-6 w-6 text-emerald-600" />
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    {workoutName}
                                </h2>

                                <Badge variant="success">
                                    Today's Workout
                                </Badge>
                            </div>

                            <p className="mt-1 text-sm text-gray-500">
                                {focus}
                            </p>
                        </div>

                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays className="h-4 w-4" />
                        Today
                    </div>

                </div>


                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                    <div className="rounded-xl bg-gray-50 p-4">
                        <div className="flex items-center gap-2 text-gray-500">
                            <Dumbbell className="h-4 w-4" />

                            <span className="text-xs">
                                Exercises
                            </span>
                        </div>

                        <p className="mt-2 text-lg font-semibold text-gray-900">
                            {exerciseCount}
                        </p>
                    </div>


                    <div className="rounded-xl bg-gray-50 p-4">
                        <div className="flex items-center gap-2 text-gray-500">
                            <Clock3 className="h-4 w-4" />

                            <span className="text-xs">
                                Estimated
                            </span>
                        </div>

                        <p className="mt-2 text-lg font-semibold text-gray-900">
                            {estimatedMinutes} min
                        </p>
                    </div>


                    <div className="rounded-xl bg-gray-50 p-4">
                        <div className="flex items-center gap-2 text-gray-500">
                            <Flame className="h-4 w-4" />

                            <span className="text-xs">
                                Focus
                            </span>
                        </div>

                        <p className="mt-2 truncate text-lg font-semibold text-gray-900">
                            {focus}
                        </p>
                    </div>

                </div>


                <div className="flex justify-end border-t border-gray-100 pt-4">

                    <Button
                        variant="primary"
                        onClick={onStart}
                    >
                        Start Workout

                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                </div>

            </div>
        </Card>
    );
}