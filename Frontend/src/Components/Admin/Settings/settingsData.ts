import type { AppSettings } from "./settingsTypes";

export const defaultSettings: AppSettings = {
    general: {
        adminName: "Admin",
        adminEmail: "admin@fittracknepal.com",
        adminPhone: "+977 9800000000",
    },

    gym: {
        gymName: "FitTrack Nepal",
        email: "info@fittracknepal.com",
        phone: "+977 9800000000",
        address: "Kathmandu, Nepal",
        website: "https://fittracknepal.com",
        description:
            "A modern fitness and wellness center focused on helping members achieve their fitness goals.",
    },

    membership: {
        defaultDuration: 30,
        gracePeriodDays: 3,
        autoRenewal: false,
        allowExpiredMembers: false,
        expiryReminderDays: 7,
    },

    attendance: {
        allowCheckIn: true,
        requireCheckOut: true,
        preventDuplicateCheckIn: true,
        lateThresholdMinutes: 15,
        allowTrainerCheckIn: true,
    },

    notifications: {
        membershipExpiryReminders: true,
        paymentReminders: true,
        workoutReminders: true,
        announcementNotifications: true,
        maintenanceNotifications: true,
        emailNotifications: true,
        inAppNotifications: true,
    },

    system: {
        currency: "NPR",
        dateFormat: "DD/MM/YYYY",
        timeFormat: "12-hour",
        defaultPageSize: 10,
    },
};