import {
    Edit,
    Eye,
    Trash2,
} from "lucide-react";

import { Button, Table } from "../../UI";

import MaintenancePriorityBadge from "./MaintenancePriorityBadge";
import MaintenanceStatusBadge from "./MaintenanceStatusBadge";
import MaintenanceTypeBadge from "./MaintenanceTypeBadge";

import type { Maintenance } from "./maintenanceTypes";

interface MaintenanceTableProps {
    data: Maintenance[];
    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (maintenance: Maintenance) => void;
}

export default function MaintenanceTable({
    data,
    onView,
    onEdit,
    onDelete,
}: MaintenanceTableProps) {
    const columns = [
        {
            key: "maintenance",
            header: "Maintenance",
            render: (item: Maintenance) => (
                <div>
                    <p className="font-medium text-gray-900">
                        {item.id}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                        {item.maintenanceType}
                    </p>
                </div>
            ),
        },
        {
            key: "equipment",
            header: "Equipment",
            render: (item: Maintenance) => (
                <div>
                    <p className="font-medium text-gray-900">
                        {item.equipmentName}
                    </p>

                    <p className="text-xs text-gray-500">
                        {item.equipmentId}
                    </p>
                </div>
            ),
        },
        {
            key: "type",
            header: "Type",
            render: (item: Maintenance) => (
                <MaintenanceTypeBadge
                    type={item.maintenanceType}
                />
            ),
        },
        {
            key: "priority",
            header: "Priority",
            render: (item: Maintenance) => (
                <MaintenancePriorityBadge
                    priority={item.priority}
                />
            ),
        },
        {
            key: "scheduledDate",
            header: "Scheduled",
            render: (item: Maintenance) => (
                <span className="text-sm text-gray-700">
                    {item.scheduledDate}
                </span>
            ),
        },
        {
            key: "technician",
            header: "Technician",
            render: (item: Maintenance) => (
                <span className="text-sm text-gray-700">
                    {item.assignedTechnician}
                </span>
            ),
        },
        {
            key: "cost",
            header: "Cost",
            render: (item: Maintenance) => (
                <span className="font-medium text-gray-900">
                    NPR{" "}
                    {item.cost.toLocaleString("en-NP")}
                </span>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (item: Maintenance) => (
                <MaintenanceStatusBadge
                    status={item.status}
                />
            ),
        },
        {
            key: "actions",
            header: "Actions",
            className: "whitespace-nowrap",
            render: (item: Maintenance) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onView(item.id)}
                        aria-label="View maintenance"
                    >
                        <Eye size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(item.id)}
                        aria-label="Edit maintenance"
                    >
                        <Edit size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(item)}
                        aria-label="Delete maintenance"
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
            emptyMessage="No maintenance records found."
        />
    );
}