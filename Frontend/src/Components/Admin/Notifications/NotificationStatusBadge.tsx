import { Badge } from "../../UI";

import type {
    NotificationStatus,
} from "./notificationTypes";

interface NotificationStatusBadgeProps {
    status: NotificationStatus;
}

const variants: Record<
    NotificationStatus,
    "success" | "info" | "warning" | "danger"
> = {
    Draft: "info",
    Scheduled: "warning",
    Published: "success",
    Archived: "info",
};

export default function NotificationStatusBadge({
    status,
}: NotificationStatusBadgeProps) {
    return (
        <Badge variant={variants[status]}>
            {status}
        </Badge>
    );
}