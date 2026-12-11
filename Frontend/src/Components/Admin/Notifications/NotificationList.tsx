import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Card,
    ConfirmDeleteModal,
    Pagination,
    useToast,
} from "../../UI";

import {
    useNotifications,
} from "./Provider/NotificationsProvider";

import NotificationToolbar from "./NotificationToolbar";
import NotificationTable from "./NotificationTable";

import type {
    Notification,
    NotificationStatus,
    NotificationType,
} from "./notificationTypes";

const PAGE_SIZE = 6;

export default function NotificationList() {
    const navigate = useNavigate();

    const {
        notifications,
        deleteNotification,
    } = useNotifications();

    const { showToast } = useToast();

    const [search, setSearch] = useState("");

    const [type, setType] =
        useState<NotificationType | "All">(
            "All"
        );

    const [status, setStatus] =
        useState<NotificationStatus | "All">(
            "All"
        );

    const [currentPage, setCurrentPage] =
        useState(1);

    const [deleteItem, setDeleteItem] =
        useState<Notification | null>(null);

    const stats = useMemo(() => {
        return {
            total: notifications.length,

            published: notifications.filter(
                (item) =>
                    item.status === "Published"
            ).length,

            scheduled: notifications.filter(
                (item) =>
                    item.status === "Scheduled"
            ).length,

            drafts: notifications.filter(
                (item) =>
                    item.status === "Draft"
            ).length,

            urgent: notifications.filter(
                (item) =>
                    item.priority === "Urgent"
            ).length,
        };
    }, [notifications]);

    const filteredNotifications =
        useMemo(() => {
            const query =
                search.toLowerCase().trim();

            return notifications.filter((item) => {
                const matchesSearch =
                    !query ||
                    item.title
                        .toLowerCase()
                        .includes(query) ||
                    item.message
                        .toLowerCase()
                        .includes(query) ||
                    item.createdBy
                        .toLowerCase()
                        .includes(query) ||
                    item.audience
                        .toLowerCase()
                        .includes(query);

                const matchesType =
                    type === "All" ||
                    item.type === type;

                const matchesStatus =
                    status === "All" ||
                    item.status === status;

                return (
                    matchesSearch &&
                    matchesType &&
                    matchesStatus
                );
            });
        }, [
            notifications,
            search,
            type,
            status,
        ]);

    const totalPages = Math.max(
        1,
        Math.ceil(
            filteredNotifications.length /
            PAGE_SIZE
        )
    );

    const paginatedNotifications =
        filteredNotifications.slice(
            (currentPage - 1) * PAGE_SIZE,
            currentPage * PAGE_SIZE
        );

    const handleDelete = () => {
        if (!deleteItem) return;

        deleteNotification(deleteItem.id);

        showToast({
            title: "Notification deleted",
            message: `${deleteItem.title} has been removed successfully.`,
            variant: "success",
        });

        setDeleteItem(null);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Notifications
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Manage gym announcements and member
                    notifications.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Total
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-gray-900">
                        {stats.total}
                    </p>
                </Card>

                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Published
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-emerald-600">
                        {stats.published}
                    </p>
                </Card>

                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Scheduled
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-amber-600">
                        {stats.scheduled}
                    </p>
                </Card>

                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Drafts
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-gray-600">
                        {stats.drafts}
                    </p>
                </Card>

                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Urgent
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-red-600">
                        {stats.urgent}
                    </p>
                </Card>
            </div>

            <Card className="p-4">
                <NotificationToolbar
                    search={search}
                    type={type}
                    status={status}
                    onSearchChange={(value) => {
                        setSearch(value);
                        setCurrentPage(1);
                    }}
                    onTypeChange={(value) => {
                        setType(value);
                        setCurrentPage(1);
                    }}
                    onStatusChange={(value) => {
                        setStatus(value);
                        setCurrentPage(1);
                    }}
                    onAdd={() =>
                        navigate(
                            "/admin/notifications/new"
                        )
                    }
                />
            </Card>

            <NotificationTable
                data={paginatedNotifications}
                onView={(id) =>
                    navigate(
                        `/admin/notifications/${id}`
                    )
                }
                onEdit={(id) =>
                    navigate(
                        `/admin/notifications/${id}/edit`
                    )
                }
                onDelete={setDeleteItem}
            />

            {filteredNotifications.length > 0 && (
                <div className="flex justify-end">
                    <Pagination
                        page={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}

            <ConfirmDeleteModal
                open={Boolean(deleteItem)}
                onClose={() => setDeleteItem(null)}
                onConfirm={handleDelete}
                itemName={deleteItem?.title}
                itemType="notification"
            />
        </div>
    );
}