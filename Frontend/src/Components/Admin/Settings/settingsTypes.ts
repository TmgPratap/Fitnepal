export interface GeneralSettings {
    adminName: string;
    adminEmail: string;
    adminPhone: string;
}

export interface GymSettings {
    gymName: string;
    email: string;
    phone: string;
    address: string;
    website: string;
    description: string;
}

export interface MembershipSettings {
    defaultDuration: number;
    gracePeriodDays: number;
    autoRenewal: boolean;
    allowExpiredMembers: boolean;
    expiryReminderDays: number;
}

export interface AttendanceSettings {
    allowCheckIn: boolean;
    requireCheckOut: boolean;
    preventDuplicateCheckIn: boolean;
    lateThresholdMinutes: number;
    allowTrainerCheckIn: boolean;
}

export interface NotificationSettings {
    membershipExpiryReminders: boolean;
    paymentReminders: boolean;
    workoutReminders: boolean;
    announcementNotifications: boolean;
    maintenanceNotifications: boolean;
    emailNotifications: boolean;
    inAppNotifications: boolean;
}

export interface SystemSettings {
    currency: "NPR" | "USD" | "INR";
    dateFormat: "DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";
    timeFormat: "12-hour" | "24-hour";
    defaultPageSize: number;
}

export interface AppSettings {
    general: GeneralSettings;
    gym: GymSettings;
    membership: MembershipSettings;
    attendance: AttendanceSettings;
    notifications: NotificationSettings;
    system: SystemSettings;
}