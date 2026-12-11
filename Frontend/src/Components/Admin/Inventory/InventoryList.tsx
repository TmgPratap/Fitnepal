import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Card,
    ConfirmDeleteModal,
    Pagination,
    useToast,
} from "../../UI";

import { useInventory } from "./Provider/InventoryProvider";

import InventoryToolbar from "./InventoryToolbar";
import InventoryTable from "./InventoryTable";

import type {
    InventoryCategory,
    InventoryItem,
    InventoryStatus,
} from "./inventoryTypes";

const PAGE_SIZE = 6;

export default function InventoryList() {
    const navigate = useNavigate();
    const { inventory, deleteInventoryItem } =
        useInventory();

    const { showToast } = useToast();

    const [search, setSearch] = useState("");
    const [category, setCategory] =
        useState<InventoryCategory | "All">("All");
    const [status, setStatus] =
        useState<InventoryStatus | "All">("All");

    const [currentPage, setCurrentPage] = useState(1);

    const [deleteItem, setDeleteItem] =
        useState<InventoryItem | null>(null);

    const stats = useMemo(() => {
        const totalItems = inventory.length;

        const totalUnits = inventory.reduce(
            (total, item) => total + item.quantity,
            0
        );

        const lowStock = inventory.filter(
            (item) => item.status === "Low Stock"
        ).length;

        const outOfStock = inventory.filter(
            (item) => item.status === "Out of Stock"
        ).length;

        const expired = inventory.filter(
            (item) => item.status === "Expired"
        ).length;

        const totalValue = inventory.reduce(
            (total, item) =>
                total + item.quantity * item.unitCost,
            0
        );

        return {
            totalItems,
            totalUnits,
            lowStock,
            outOfStock,
            expired,
            totalValue,
        };
    }, [inventory]);

    const filteredInventory = useMemo(() => {
        const query = search.toLowerCase().trim();

        return inventory.filter((item) => {
            const matchesSearch =
                !query ||
                item.name.toLowerCase().includes(query) ||
                item.sku.toLowerCase().includes(query) ||
                item.supplier.toLowerCase().includes(query) ||
                item.location.toLowerCase().includes(query);

            const matchesCategory =
                category === "All" ||
                item.category === category;

            const matchesStatus =
                status === "All" ||
                item.status === status;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesStatus
            );
        });
    }, [inventory, search, category, status]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredInventory.length / PAGE_SIZE)
    );

    const paginatedInventory = filteredInventory.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleCategoryChange = (
        value: InventoryCategory | "All"
    ) => {
        setCategory(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (
        value: InventoryStatus | "All"
    ) => {
        setStatus(value);
        setCurrentPage(1);
    };

    const handleDelete = () => {
        if (!deleteItem) return;

        deleteInventoryItem(deleteItem.id);

        showToast({
            title: "Inventory item deleted",
            message: `${deleteItem.name} has been removed successfully.`,
            variant: "success",
        });

        setDeleteItem(null);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Inventory
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Manage gym supplies, stock levels, and inventory
                    records.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Total Items
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-gray-900">
                        {stats.totalItems}
                    </p>
                </Card>

                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Total Units
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-gray-900">
                        {stats.totalUnits.toLocaleString()}
                    </p>
                </Card>

                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Low Stock
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-amber-600">
                        {stats.lowStock}
                    </p>
                </Card>

                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Out of Stock
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-red-600">
                        {stats.outOfStock}
                    </p>
                </Card>

                <Card className="p-5">
                    <p className="text-sm text-gray-500">
                        Inventory Value
                    </p>

                    <p className="mt-2 text-xl font-semibold text-gray-900">
                        NPR {stats.totalValue.toLocaleString("en-NP")}
                    </p>
                </Card>
            </div>

            {/* Toolbar */}
            <Card className="p-4">
                <InventoryToolbar
                    search={search}
                    category={category}
                    status={status}
                    onSearchChange={handleSearchChange}
                    onCategoryChange={handleCategoryChange}
                    onStatusChange={handleStatusChange}
                    onAdd={() => navigate("/admin/inventory/new")}
                />
            </Card>

            {/* Table */}
            <InventoryTable
                data={paginatedInventory}
                onView={(id) =>
                    navigate(`/admin/inventory/${id}`)
                }
                onEdit={(id) =>
                    navigate(`/admin/inventory/${id}/edit`)
                }
                onDelete={setDeleteItem}
            />

            {/* Pagination */}
            {filteredInventory.length > 0 && (
                <div className="flex justify-end">
                    <Pagination
                        page={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}

            {/* Delete Confirmation */}
            <ConfirmDeleteModal
                open={Boolean(deleteItem)}
                onClose={() => setDeleteItem(null)}
                onConfirm={handleDelete}
                itemName={deleteItem?.name}
                itemType="inventory item"
            />
        </div>
    );
}