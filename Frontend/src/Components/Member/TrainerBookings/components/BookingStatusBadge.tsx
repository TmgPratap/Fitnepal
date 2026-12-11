import { Badge } from "../../../../Components/UI";
import type { BookingStatus } from "../types";

interface BookingStatusBadgeProps {
    status: BookingStatus;
}

const statusConfig: Record<
    BookingStatus,
    {
        variant:
        | "success"
        | "warning"
        | "danger"
        | "info";
        label: string;
    }
> = {
    Pending: {
        variant: "warning",
        label: "Pending",
    },
    Confirmed: {
        variant: "success",
        label: "Confirmed",
    },
    Cancelled: {
        variant: "danger",
        label: "Cancelled",
    },
    Completed: {
        variant: "info",
        label: "Completed",
    },
};

export default function BookingStatusBadge({
    status,
}: BookingStatusBadgeProps) {
    const config = statusConfig[status];

    return (
        <Badge variant={config.variant}>
            {config.label}
        </Badge>
    );
}