import type { ExerciseStatus } from "./exerciseTypes";

interface ExerciseStatusBadgeProps {
    status: ExerciseStatus;
}

export default function ExerciseStatusBadge({
    status,
}: ExerciseStatusBadgeProps) {
    const isActive = status === "Active";

    return (
        <span
            className={`
                inline-flex items-center gap-1.5
                rounded-full px-2.5 py-1
                text-xs font-medium
                ${isActive
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                    : "bg-gray-100 text-gray-600 ring-1 ring-inset ring-gray-500/20"
                }
            `}
        >
            <span
                className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-gray-400"
                    }`}
            />
            {status}
        </span>
    );
}