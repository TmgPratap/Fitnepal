import type { WorkoutPlanStatus } from "./workoutPlanTypes";

interface WorkoutPlanStatusBadgeProps {
    status: WorkoutPlanStatus;
}

const styles: Record<WorkoutPlanStatus, string> = {
    Active: "bg-green-50 text-green-700 ring-green-600/20",
    Inactive: "bg-gray-100 text-gray-600 ring-gray-500/20",
};

export default function WorkoutPlanStatusBadge({
    status,
}: WorkoutPlanStatusBadgeProps) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
        >
            <span
                className={`mr-1.5 h-1.5 w-1.5 rounded-full ${status === "Active" ? "bg-green-600" : "bg-gray-400"
                    }`}
            />
            {status}
        </span>
    );
}