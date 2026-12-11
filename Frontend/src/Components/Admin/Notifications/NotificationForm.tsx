import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Button,
    Card,
    Input,
    Select,
    Textarea,
    useToast,
} from "../../UI";

import {
    useNotifications,
} from "./Provider/NotificationsProvider";

import type {
    NotificationAudience,
    NotificationFormData,
    NotificationPriority,
    NotificationStatus,
    NotificationType,
} from "./notificationTypes";

const types: NotificationType[] = [
    "Announcement",
    "Membership",
    "Payment",
    "Workout",
    "Maintenance",
    "General",
];

const priorities: NotificationPriority[] = [
    "Low",
    "Medium",
    "High",
    "Urgent",
];

const statuses: NotificationStatus[] = [
    "Draft",
    "Scheduled",
    "Published",
    "Archived",
];

const audiences: NotificationAudience[] = [
    "All Members",
    "Active Members",
    "Trainers",
    "Administrators",
    "Specific Members",
];

export default function NotificationForm() {
    const navigate = useNavigate();
    const { notificationId } = useParams();

    const {
        addNotification,
        updateNotification,
        getNotification,
    } = useNotifications();

    const { showToast } = useToast();

    const isEditMode =
        Boolean(notificationId);

    const [formData, setFormData] =
        useState<NotificationFormData>({
            title: "",
            message: "",
            type: "Announcement",
            priority: "Medium",
            status: "Draft",
            audience: "All Members",
            scheduledDate: "",
            publishedDate: "",
            createdBy: "Admin",
            expiresAt: "",
        });

    useEffect(() => {
        if (!notificationId) return;

        const notification =
            getNotification(notificationId);

        if (!notification) {
            navigate("/admin/notifications");
            return;
        }

        setFormData({
            title: notification.title,
            message: notification.message,
            type: notification.type,
            priority: notification.priority,
            status: notification.status,
            audience: notification.audience,
            scheduledDate:
                notification.scheduledDate ?? "",
            publishedDate:
                notification.publishedDate ?? "",
            createdBy: notification.createdBy,
            expiresAt:
                notification.expiresAt ?? "",
        });
    }, [
        notificationId,
        getNotification,
        navigate,
    ]);

    const updateField = <
        K extends keyof NotificationFormData
    >(
        field: K,
        value: NotificationFormData[K]
    ) => {
        setFormData((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const handleSubmit = (
        event: React.FormEvent
    ) => {
        event.preventDefault();

        if (!formData.title.trim()) {
            showToast({
                title: "Validation error",
                message:
                    "Please enter a notification title.",
                variant: "error",
            });
            return;
        }

        if (!formData.message.trim()) {
            showToast({
                title: "Validation error",
                message:
                    "Please enter the notification message.",
                variant: "error",
            });
            return;
        }

        if (
            formData.status === "Scheduled" &&
            !formData.scheduledDate
        ) {
            showToast({
                title: "Validation error",
                message:
                    "Please select a scheduled date.",
                variant: "error",
            });
            return;
        }

        if (
            formData.status === "Published" &&
            !formData.publishedDate
        ) {
            showToast({
                title: "Validation error",
                message:
                    "Please select the published date.",
                variant: "error",
            });
            return;
        }

        if (
            isEditMode &&
            notificationId
        ) {
            updateNotification(
                notificationId,
                formData
            );

            showToast({
                title: "Notification updated",
                message: `${formData.title} has been updated successfully.`,
                variant: "success",
            });
        } else {
            addNotification(formData);

            showToast({
                title: "Notification created",
                message: `${formData.title} has been created successfully.`,
                variant: "success",
            });
        }

        navigate("/admin/notifications");
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    {isEditMode
                        ? "Edit Notification"
                        : "Create Notification"}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    {isEditMode
                        ? "Update notification information."
                        : "Create an announcement or notification for your gym audience."}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6"
            >
                <Card className="p-6">
                    <div className="space-y-5">
                        <Input
                            label="Title"
                            value={formData.title}
                            onChange={(event) =>
                                updateField(
                                    "title",
                                    event.target.value
                                )
                            }
                            placeholder="Enter notification title"
                            required
                        />

                        <Textarea
                            label="Message"
                            value={formData.message}
                            onChange={(event) =>
                                updateField(
                                    "message",
                                    event.target.value
                                )
                            }
                            placeholder="Write your notification message..."
                            rows={6}
                            required
                        />
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <Select
                            label="Notification Type"
                            value={formData.type}
                            onChange={(event) =>
                                updateField(
                                    "type",
                                    event.target.value as NotificationType
                                )
                            }
                            options={types.map(
                                (item) => ({
                                    label: item,
                                    value: item,
                                })
                            )}
                        />

                        <Select
                            label="Priority"
                            value={formData.priority}
                            onChange={(event) =>
                                updateField(
                                    "priority",
                                    event.target.value as NotificationPriority
                                )
                            }
                            options={priorities.map(
                                (item) => ({
                                    label: item,
                                    value: item,
                                })
                            )}
                        />

                        <Select
                            label="Status"
                            value={formData.status}
                            onChange={(event) =>
                                updateField(
                                    "status",
                                    event.target.value as NotificationStatus
                                )
                            }
                            options={statuses.map(
                                (item) => ({
                                    label: item,
                                    value: item,
                                })
                            )}
                        />

                        <Select
                            label="Audience"
                            value={formData.audience}
                            onChange={(event) =>
                                updateField(
                                    "audience",
                                    event.target.value as NotificationAudience
                                )
                            }
                            options={audiences.map(
                                (item) => ({
                                    label: item,
                                    value: item,
                                })
                            )}
                        />

                        <Input
                            label="Created By"
                            value={formData.createdBy}
                            onChange={(event) =>
                                updateField(
                                    "createdBy",
                                    event.target.value
                                )
                            }
                        />

                        <Input
                            label="Scheduled Date"
                            type="date"
                            value={
                                formData.scheduledDate ?? ""
                            }
                            onChange={(event) =>
                                updateField(
                                    "scheduledDate",
                                    event.target.value
                                )
                            }
                        />

                        <Input
                            label="Published Date"
                            type="date"
                            value={
                                formData.publishedDate ?? ""
                            }
                            onChange={(event) =>
                                updateField(
                                    "publishedDate",
                                    event.target.value
                                )
                            }
                        />

                        <Input
                            label="Expiry Date"
                            type="date"
                            value={
                                formData.expiresAt ?? ""
                            }
                            onChange={(event) =>
                                updateField(
                                    "expiresAt",
                                    event.target.value
                                )
                            }
                        />
                    </div>
                </Card>

                <div className="flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() =>
                            navigate(
                                "/admin/notifications"
                            )
                        }
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        variant="primary"
                    >
                        {isEditMode
                            ? "Update Notification"
                            : "Create Notification"}
                    </Button>
                </div>
            </form>
        </div>
    );
}