import { Plus, Search } from "lucide-react";
import { Button, Input, Select } from "../../UI";
import type {
    InventoryCategory,
    InventoryStatus,
} from "./inventoryTypes";

interface InventoryToolbarProps {
    search: string;
    category: InventoryCategory | "All";
    status: InventoryStatus | "All";
    onSearchChange: (value: string) => void;
    onCategoryChange: (
        value: InventoryCategory | "All"
    ) => void;
    onStatusChange: (
        value: InventoryStatus | "All"
    ) => void;
    onAdd: () => void;
}

export default function InventoryToolbar({
    search,
    category,
    status,
    onSearchChange,
    onCategoryChange,
    onStatusChange,
    onAdd,
}: InventoryToolbarProps) {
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
                        placeholder="Search inventory..."
                        className="pl-9"
                    />
                </div>

                <Select
                    value={category}
                    onChange={(event) =>
                        onCategoryChange(
                            event.target.value as InventoryCategory | "All"
                        )
                    }
                    options={[
                        { label: "All Categories", value: "All" },
                        { label: "Supplements", value: "Supplements" },
                        {
                            label: "Cleaning Supplies",
                            value: "Cleaning Supplies",
                        },
                        {
                            label: "Gym Accessories",
                            value: "Gym Accessories",
                        },
                        { label: "First Aid", value: "First Aid" },
                        {
                            label: "Towels & Linens",
                            value: "Towels & Linens",
                        },
                        { label: "Beverages", value: "Beverages" },
                        { label: "Other", value: "Other" },
                    ]}
                />

                <Select
                    value={status}
                    onChange={(event) =>
                        onStatusChange(
                            event.target.value as InventoryStatus | "All"
                        )
                    }
                    options={[
                        { label: "All Statuses", value: "All" },
                        { label: "In Stock", value: "In Stock" },
                        { label: "Low Stock", value: "Low Stock" },
                        {
                            label: "Out of Stock",
                            value: "Out of Stock",
                        },
                        { label: "Expired", value: "Expired" },
                    ]}
                />
            </div>

            <Button
                variant="primary"
                size="md"
                onClick={onAdd}
            >
                <Plus size={17} />
                Add Inventory
            </Button>
        </div>
    );
}