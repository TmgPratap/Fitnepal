import { Badge } from "../../UI";
import type { MaintenanceType } from "./maintenanceTypes";

interface MaintenanceTypeBadgeProps {
    type: MaintenanceType;
}

export default function MaintenanceTypeBadge({
    type,
}: MaintenanceTypeBadgeProps) {
    const variants: Record<
        MaintenanceType,
        "success" | "warning" | "danger" | "info"
    > = {
        Preventive: "success",
        Corrective: "danger",
        Inspection: "info",
    };

    return (
        <Badge variant={variants[type]}>
            {type}
        </Badge>
    );
}