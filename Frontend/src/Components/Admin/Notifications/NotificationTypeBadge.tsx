import { Badge } from "../../UI";

import type {
    NotificationType,
} from "./notificationTypes";

interface NotificationTypeBadgeProps {
    type: NotificationType;
}

const variants: Record<
    NotificationType,
    "success" | "info" | "warning" | "danger"
> = {
    Announcement: "success",
    Membership: "info",
    Payment: "warning",
    Workout: "success",
    Maintenance: "danger",
    General: "info",
};

export default function NotificationTypeBadge({
    type,
}: NotificationTypeBadgeProps) {
    return (
        <Badge variant={variants[type]}>
            {type}
        </Badge>
    );
}