export type NotificationType =
    | "Announcement"
    | "Membership"
    | "Payment"
    | "Workout"
    | "Maintenance"
    | "General";

export type NotificationPriority =
    | "Low"
    | "Medium"
    | "High"
    | "Urgent";

export type NotificationStatus =
    | "Draft"
    | "Scheduled"
    | "Published"
    | "Archived";

export type NotificationAudience =
    | "All Members"
    | "Active Members"
    | "Trainers"
    | "Administrators"
    | "Specific Members";

export interface Notification {
    id: string;
    title: string;
    message: string;
    type: NotificationType;
    priority: NotificationPriority;
    status: NotificationStatus;
    audience: NotificationAudience;
    scheduledDate?: string;
    publishedDate?: string;
    createdBy: string;
    createdAt: string;
    expiresAt?: string;
}

export type NotificationFormData = Omit<
    Notification,
    "id" | "createdAt"
>;