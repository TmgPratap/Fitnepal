import { BellRing } from "lucide-react";

import SettingsSection from "./SettingsSection";
import { useSettings } from "./Provider/SettingsProvider";

export default function NotificationSettings() {
    const { settings, updateSettings } = useSettings();

    const notifications = settings.notifications;

    const notificationOptions = [
        {
            key: "membershipExpiryReminders" as const,
            title: "Membership Expiry Reminders",
            description: "Notify members when their memberships are about to expire.",
        },
        {
            key: "paymentReminders" as const,
            title: "Payment Reminders",
            description: "Send reminders about pending or overdue payments.",
        },
        {
            key: "workoutReminders" as const,
            title: "Workout Reminders",
            description: "Notify members about upcoming workouts and sessions.",
        },
        {
            key: "announcementNotifications" as const,
            title: "Announcement Notifications",
            description: "Notify members when new announcements are published.",
        },
        {
            key: "maintenanceNotifications" as const,
            title: "Maintenance Notifications",
            description: "Notify administrators about equipment maintenance updates.",
        },
        {
            key: "emailNotifications" as const,
            title: "Email Notifications",
            description: "Enable email-based notifications.",
        },
        {
            key: "inAppNotifications" as const,
            title: "In-App Notifications",
            description: "Display notifications inside the application.",
        },
    ];

    return (
        <div className="space-y-6">
            <SettingsSection
                title="Notification Preferences"
                description="Choose which notifications should be enabled in FitTrack Nepal."
            >
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <BellRing size={22} />
                    </div>

                    <div>
                        <h3 className="font-medium text-gray-900">
                            Notification Controls
                        </h3>
                        <p className="text-sm text-gray-500">
                            Manage notification preferences
                        </p>
                    </div>
                </div>

                <div className="divide-y divide-gray-100">
                    {notificationOptions.map((option) => (
                        <label
                            key={option.key}
                            className="flex cursor-pointer items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                        >
                            <div>
                                <p className="text-sm font-medium text-gray-800">
                                    {option.title}
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    {option.description}
                                </p>
                            </div>

                            <input
                                type="checkbox"
                                checked={notifications[option.key]}
                                onChange={(e) =>
                                    updateSettings("notifications", {
                                        [option.key]: e.target.checked,
                                    })
                                }
                                className="mt-1 h-4 w-4 accent-emerald-600"
                            />
                        </label>
                    ))}
                </div>
            </SettingsSection>
        </div>
    );
}