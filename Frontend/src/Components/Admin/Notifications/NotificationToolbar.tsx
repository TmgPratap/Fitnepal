import { Plus, Search } from "lucide-react";

import {
    Button,
    Input,
    Select,
} from "../../UI";

import type {
    NotificationStatus,
    NotificationType,
} from "./notificationTypes";

interface NotificationToolbarProps {
    search: string;
    type: NotificationType | "All";
    status: NotificationStatus | "All";

    onSearchChange: (value: string) => void;

    onTypeChange: (
        value: NotificationType | "All"
    ) => void;

    onStatusChange: (
        value: NotificationStatus | "All"
    ) => void;

    onAdd: () => void;
}

export default function NotificationToolbar({
    search,
    type,
    status,
    onSearchChange,
    onTypeChange,
    onStatusChange,
    onAdd,
}: NotificationToolbarProps) {
    return (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-col gap-3 md:flex-row">
                <div className="relative w-full md:max-w-sm">
                    <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <Input
                        value={search}
                        onChange={(event) =>
                            onSearchChange(event.target.value)
                        }
                        placeholder="Search notifications..."
                        className="pl-9"
                    />
                </div>

                <Select
                    value={type}
                    onChange={(event) =>
                        onTypeChange(
                            event.target.value as
                            | NotificationType
                            | "All"
                        )
                    }
                    options={[
                        {
                            label: "All Types",
                            value: "All",
                        },
                        {
                            label: "Announcement",
                            value: "Announcement",
                        },
                        {
                            label: "Membership",
                            value: "Membership",
                        },
                        {
                            label: "Payment",
                            value: "Payment",
                        },
                        {
                            label: "Workout",
                            value: "Workout",
                        },
                        {
                            label: "Maintenance",
                            value: "Maintenance",
                        },
                        {
                            label: "General",
                            value: "General",
                        },
                    ]}
                />

                <Select
                    value={status}
                    onChange={(event) =>
                        onStatusChange(
                            event.target.value as
                            | NotificationStatus
                            | "All"
                        )
                    }
                    options={[
                        {
                            label: "All Statuses",
                            value: "All",
                        },
                        {
                            label: "Draft",
                            value: "Draft",
                        },
                        {
                            label: "Scheduled",
                            value: "Scheduled",
                        },
                        {
                            label: "Published",
                            value: "Published",
                        },
                        {
                            label: "Archived",
                            value: "Archived",
                        },
                    ]}
                />
            </div>

            <Button
                variant="primary"
                size="md"
                onClick={onAdd}
            >
                <Plus size={17} />
                Create Notification
            </Button>
        </div>
    );
}