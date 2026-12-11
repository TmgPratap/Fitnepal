import { Edit, Eye, Trash2 } from "lucide-react";

import { Button, Table } from "../../UI";
import type { TableColumn } from "../../UI";

import InventoryCategoryBadge from "./InventoryCategoryBadge";
import InventoryStatusBadge from "./InventoryStatusBadge";

import type { InventoryItem } from "./inventoryTypes";

interface InventoryTableProps {
    data: InventoryItem[];
    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (item: InventoryItem) => void;
}

export default function InventoryTable({
    data,
    onView,
    onEdit,
    onDelete,
}: InventoryTableProps) {
    const columns: TableColumn<InventoryItem>[] = [
        {
            key: "item",
            header: "Item",
            render: (item) => (
                <div>
                    <p className="font-medium text-gray-900">
                        {item.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                        {item.sku}
                    </p>
                </div>
            ),
        },
        {
            key: "category",
            header: "Category",
            render: (item) => (
                <InventoryCategoryBadge
                    category={item.category}
                />
            ),
        },
        {
            key: "quantity",
            header: "Stock",
            render: (item) => (
                <div>
                    <p className="font-medium text-gray-900">
                        {item.quantity} {item.unit}
                    </p>
                    <p className="text-xs text-gray-500">
                        Min: {item.minimumStock}
                    </p>
                </div>
            ),
        },
        {
            key: "supplier",
            header: "Supplier",
            render: (item) => (
                <span className="text-sm text-gray-700">
                    {item.supplier}
                </span>
            ),
        },
        {
            key: "unitCost",
            header: "Unit Cost",
            render: (item) => (
                <span className="font-medium text-gray-900">
                    NPR {item.unitCost.toLocaleString("en-NP")}
                </span>
            ),
        },
        {
            key: "location",
            header: "Location",
            render: (item) => (
                <span className="text-sm text-gray-700">
                    {item.location}
                </span>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (item) => (
                <InventoryStatusBadge status={item.status} />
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
                        aria-label="View inventory item"
                    >
                        <Eye size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(item.id)}
                        aria-label="Edit inventory item"
                    >
                        <Edit size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(item)}
                        aria-label="Delete inventory item"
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
            emptyMessage="No inventory items found."
        />
    );
}