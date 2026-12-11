import { Badge } from "../../UI";
import type { MaintenancePriority } from "./maintenanceTypes";

interface MaintenancePriorityBadgeProps {
    priority: MaintenancePriority;
}

export default function MaintenancePriorityBadge({
    priority,
}: MaintenancePriorityBadgeProps) {
    const variants: Record<
        MaintenancePriority,
        "success" | "warning" | "danger" | "info"
    > = {
        Low: "success",
        Medium: "info",
        High: "warning",
        Critical: "danger",
    };

    return (
        <Badge variant={variants[priority]}>
            {priority}
        </Badge>
    );
}