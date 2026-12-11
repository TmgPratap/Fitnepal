import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import { initialNotifications } from "../notificationData";

import type {
    Notification,
    NotificationFormData,
} from "../notificationTypes";

interface NotificationsContextValue {
    notifications: Notification[];

    addNotification: (
        data: NotificationFormData
    ) => void;

    updateNotification: (
        id: string,
        data: NotificationFormData
    ) => void;

    deleteNotification: (id: string) => void;

    getNotification: (
        id: string
    ) => Notification | undefined;
}

const NotificationsContext =
    createContext<NotificationsContextValue | undefined>(
        undefined
    );

export function NotificationsProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [notifications, setNotifications] =
        useState<Notification[]>(
            initialNotifications
        );

    const addNotification = (
        data: NotificationFormData
    ) => {
        const newNotification: Notification = {
            ...data,
            id: `NTF${String(
                notifications.length + 1
            ).padStart(3, "0")}`,
            createdAt: new Date()
                .toISOString()
                .split("T")[0],
        };

        setNotifications((current) => [
            ...current,
            newNotification,
        ]);
    };

    const updateNotification = (
        id: string,
        data: NotificationFormData
    ) => {
        setNotifications((current) =>
            current.map((notification) =>
                notification.id === id
                    ? {
                        ...notification,
                        ...data,
                    }
                    : notification
            )
        );
    };

    const deleteNotification = (id: string) => {
        setNotifications((current) =>
            current.filter(
                (notification) => notification.id !== id
            )
        );
    };

    const getNotification = (id: string) => {
        return notifications.find(
            (notification) => notification.id === id
        );
    };

    return (
        <NotificationsContext.Provider
            value={{
                notifications,
                addNotification,
                updateNotification,
                deleteNotification,
                getNotification,
            }}
        >
            {children}
        </NotificationsContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(
        NotificationsContext
    );

    if (!context) {
        throw new Error(
            "useNotifications must be used within NotificationsProvider"
        );
    }

    return context;
}