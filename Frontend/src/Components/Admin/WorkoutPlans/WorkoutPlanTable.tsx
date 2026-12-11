import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2, Dumbbell } from "lucide-react";

import WorkoutPlanStatusBadge from "./WorkoutPlanStatusBadge";
import type { WorkoutPlan } from "./workoutPlanTypes";

interface WorkoutPlanTableProps {
    plans: WorkoutPlan[];
    onDelete: (plan: WorkoutPlan) => void;
}

export default function WorkoutPlanTable({
    plans,
    onDelete,
}: WorkoutPlanTableProps) {
    if (plans.length === 0) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                    <Dumbbell size={22} />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-gray-900">
                    No workout plans found
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                    Try changing your filters or create a new workout plan.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-237.5 text-left">
                    <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                            {[
                                "Workout Plan",
                                "Goal",
                                "Difficulty",
                                "Duration",
                                "Schedule",
                                "Trainer",
                                "Status",
                                "Actions",
                            ].map((heading) => (
                                <th
                                    key={heading}
                                    className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500"
                                >
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {plans.map((plan) => (
                            <tr
                                key={plan.id}
                                className="transition hover:bg-gray-50/70"
                            >
                                <td className="px-5 py-4">
                                    <div className="font-medium text-gray-900">
                                        {plan.name}
                                    </div>
                                    <div className="mt-1 text-xs text-gray-500">
                                        {plan.id} · {plan.exercises.length} exercises
                                    </div>
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {plan.goal}
                                </td>

                                <td className="px-5 py-4">
                                    <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                                        {plan.difficulty}
                                    </span>
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {plan.durationWeeks} weeks
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {plan.daysPerWeek} days/week
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {plan.assignedTrainer}
                                </td>

                                <td className="px-5 py-4">
                                    <WorkoutPlanStatusBadge status={plan.status} />
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-1">
                                        <Link
                                            to={`/admin/workout-plans/${plan.id}`}
                                            title="View details"
                                            className="rounded-lg p-2 text-gray-500 hover:bg-emerald-50 hover:text-emerald-700"
                                        >
                                            <Eye size={17} />
                                        </Link>

                                        <Link
                                            to={`/admin/workout-plans/${plan.id}/edit`}
                                            title="Edit workout plan"
                                            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                                        >
                                            <Pencil size={16} />
                                        </Link>

                                        <button
                                            type="button"
                                            title="Delete workout plan"
                                            onClick={() => onDelete(plan)}
                                            className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}