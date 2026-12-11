import {
    Edit,
    Eye,
    Trash2,
} from "lucide-react";

import {
    Button,
    Table,
} from "../../UI";

import type { TableColumn } from "../../UI";

import NotificationStatusBadge from "./NotificationStatusBadge";
import NotificationTypeBadge from "./NotificationTypeBadge";

import type {
    Notification,
} from "./notificationTypes";

interface NotificationTableProps {
    data: Notification[];
    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (notification: Notification) => void;
}

export default function NotificationTable({
    data,
    onView,
    onEdit,
    onDelete,
}: NotificationTableProps) {
    const columns: TableColumn<Notification>[] = [
        {
            key: "notification",
            header: "Notification",
            render: (item) => (
                <div className="min-w-55">
                    <p className="font-medium text-gray-900">
                        {item.title}
                    </p>

                    <p className="mt-1 max-w-sm truncate text-xs text-gray-500">
                        {item.message}
                    </p>
                </div>
            ),
        },

        {
            key: "type",
            header: "Type",
            render: (item) => (
                <NotificationTypeBadge
                    type={item.type}
                />
            ),
        },

        {
            key: "audience",
            header: "Audience",
            render: (item) => (
                <span className="text-sm text-gray-700">
                    {item.audience}
                </span>
            ),
        },

        {
            key: "createdBy",
            header: "Created By",
            render: (item) => (
                <span className="text-sm text-gray-700">
                    {item.createdBy}
                </span>
            ),
        },

        {
            key: "date",
            header: "Date",
            render: (item) => (
                <span className="text-sm text-gray-700">
                    {item.publishedDate ??
                        item.scheduledDate ??
                        item.createdAt}
                </span>
            ),
        },

        {
            key: "status",
            header: "Status",
            render: (item) => (
                <NotificationStatusBadge
                    status={item.status}
                />
            ),
        },

        {
            key: "actions",
            header: "Actions",
            className: "whitespace-nowrap",
            render: (item) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onView(item.id)}
                        aria-label="View notification"
                    >
                        <Eye size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(item.id)}
                        aria-label="Edit notification"
                    >
                        <Edit size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(item)}
                        aria-label="Delete notification"
                        className="text-red-600 hover:text-red-700"
                    >
                        <Trash2 size={16} />
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <Table
            columns={columns}
            data={data}
            getRowKey={(item) => item.id}
            emptyMessage="No notifications found."
        />
    );
}