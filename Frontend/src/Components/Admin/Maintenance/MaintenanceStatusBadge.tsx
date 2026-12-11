import { Badge } from "../../UI";
import type { MaintenanceStatus } from "./maintenanceTypes";

interface MaintenanceStatusBadgeProps {
    status: MaintenanceStatus;
}

export default function MaintenanceStatusBadge({
    status,
}: MaintenanceStatusBadgeProps) {
    const variants: Record<
        MaintenanceStatus,
        "success" | "warning" | "danger" | "info"
    > = {
        Pending: "warning",
        "In Progress": "info",
        Completed: "success",
        Cancelled: "danger",
    };

    return (
        <Badge variant={variants[status]}>
            {status}
        </Badge>
    );
}