import {
    ArrowLeft,
    Edit,
} from "lucide-react";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    Button,
    Card,
} from "../../UI";

import {
    useNotifications,
} from "./Provider/NotificationsProvider";

import NotificationStatusBadge from "./NotificationStatusBadge";
import NotificationTypeBadge from "./NotificationTypeBadge";

export default function NotificationDetails() {
    const navigate = useNavigate();

    const { notificationId } =
        useParams();

    const {
        getNotification,
    } = useNotifications();

    const notification = notificationId
        ? getNotification(notificationId)
        : undefined;

    if (!notification) {
        return (
            <div className="space-y-4">
                <Button
                    variant="ghost"
                    onClick={() =>
                        navigate(
                            "/admin/notifications"
                        )
                    }
                >
                    <ArrowLeft size={17} />
                    Back to Notifications
                </Button>

                <Card className="p-10 text-center">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Notification not found
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        The requested notification does
                        not exist.
                    </p>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <Button
                        variant="ghost"
                        onClick={() =>
                            navigate(
                                "/admin/notifications"
                            )
                        }
                    >
                        <ArrowLeft size={17} />
                        Back to Notifications
                    </Button>

                    <h1 className="mt-3 text-2xl font-semibold text-gray-900">
                        {notification.title}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        {notification.id}
                    </p>
                </div>

                <Button
                    variant="primary"
                    onClick={() =>
                        navigate(
                            `/admin/notifications/${notification.id}/edit`
                        )
                    }
                >
                    <Edit size={17} />
                    Edit Notification
                </Button>
            </div>

            <Card className="p-6">
                <div className="flex flex-wrap items-center gap-2">
                    <NotificationTypeBadge
                        type={notification.type}
                    />

                    <NotificationStatusBadge
                        status={notification.status}
                    />
                </div>

                <div className="mt-6">
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                        Message
                    </p>

                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-700">
                        {notification.message}
                    </p>
                </div>
            </Card>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Card className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Notification Information
                    </h2>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <InfoItem
                            label="Type"
                            value={notification.type}
                        />

                        <InfoItem
                            label="Priority"
                            value={notification.priority}
                        />

                        <InfoItem
                            label="Audience"
                            value={notification.audience}
                        />

                        <InfoItem
                            label="Created By"
                            value={notification.createdBy}
                        />

                        <InfoItem
                            label="Created At"
                            value={notification.createdAt}
                        />

                        <InfoItem
                            label="Scheduled Date"
                            value={
                                notification.scheduledDate ??
                                "—"
                            }
                        />

                        <InfoItem
                            label="Published Date"
                            value={
                                notification.publishedDate ??
                                "—"
                            }
                        />

                        <InfoItem
                            label="Expiry Date"
                            value={
                                notification.expiresAt ??
                                "—"
                            }
                        />
                    </div>
                </Card>

                <Card className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Delivery Summary
                    </h2>

                    <div className="mt-6 space-y-5">
                        <div>
                            <p className="text-sm text-gray-500">
                                Audience
                            </p>

                            <p className="mt-1 font-medium text-gray-900">
                                {notification.audience}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Priority
                            </p>

                            <p className="mt-1 font-medium text-gray-900">
                                {notification.priority}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Status
                            </p>

                            <div className="mt-2">
                                <NotificationStatusBadge
                                    status={
                                        notification.status
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}

function InfoItem({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                {label}
            </p>

            <p className="mt-1 text-sm font-medium text-gray-900">
                {value}
            </p>
        </div>
    );
}