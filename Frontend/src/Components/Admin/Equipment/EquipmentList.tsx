import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Activity,
    CheckCircle2,
    Package,
    Wrench,
} from "lucide-react";

import EquipmentToolbar from "./EquipmentToolbar";
import EquipmentTable from "./EquipmentTable";

import { useEquipment } from "./Provider/EquipmentProvider";
import { useToast, ConfirmDeleteModal } from "../../UI";

import type { Equipment } from "./equipmentTypes";

const PAGE_SIZE = 6;

const statsConfig = [
    {
        title: "Total Equipment",
        icon: Package,
        color: "bg-emerald-50 text-emerald-600",
        getValue: (items: Equipment[]) =>
            items.reduce((total, item) => total + item.quantity, 0),
    },
    {
        title: "Available",
        icon: CheckCircle2,
        color: "bg-blue-50 text-blue-600",
        getValue: (items: Equipment[]) =>
            items
                .filter((item) => item.status === "Available")
                .reduce((total, item) => total + item.quantity, 0),
    },
    {
        title: "In Use",
        icon: Activity,
        color: "bg-amber-50 text-amber-600",
        getValue: (items: Equipment[]) =>
            items
                .filter((item) => item.status === "In Use")
                .reduce((total, item) => total + item.quantity, 0),
    },
    {
        title: "Under Maintenance",
        icon: Wrench,
        color: "bg-red-50 text-red-600",
        getValue: (items: Equipment[]) =>
            items
                .filter((item) => item.status === "Under Maintenance")
                .reduce((total, item) => total + item.quantity, 0),
    },
];

function StatCard({
    title,
    value,
    icon: Icon,
    color,
}: {
    title: string;
    value: number;
    icon: typeof Package;
    color: string;
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{title}</p>
                <div className={`rounded-lg p-2 ${color}`}>
                    <Icon size={19} />
                </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900">
                {value}
            </p>
        </div>
    );
}

export default function EquipmentList() {
    const navigate = useNavigate();

    const {
        equipment,
        isLoading,
        error,
        deleteEquipment,
        refreshEquipment,
    } = useEquipment();

    const { showToast } = useToast();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");
    const [page, setPage] = useState(1);
    const [selectedEquipment, setSelectedEquipment] =
        useState<Equipment | null>(null);

    const filteredEquipment = useMemo(() => {
        return equipment.filter((item) => {
            const searchMatch = [
                item.name,
                item.id,
                item.brand,
                item.model,
                item.location,
            ]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase());

            const categoryMatch =
                category === "All" || item.category === category;

            const statusMatch =
                status === "All" || item.status === status;

            return searchMatch && categoryMatch && statusMatch;
        });
    }, [equipment, search, category, status]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredEquipment.length / PAGE_SIZE)
    );

    const currentPage = Math.min(page, totalPages);

    const paginatedEquipment = filteredEquipment.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    const handleDelete = async () => {
        if (!selectedEquipment) return;

        try {
            await deleteEquipment(selectedEquipment.id);

            showToast({
                title: "Equipment deleted",
                message: `${selectedEquipment.name} has been deleted successfully.`,
                variant: "success",
            });

            setSelectedEquipment(null);
        } catch (error) {
            console.error("Failed to delete equipment:", error);

            showToast({
                title: "Delete failed",
                message: "Unable to delete equipment. Please try again.",
                variant: "error",
            });
        }
    };

    if (isLoading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />

                    <p className="mt-3 text-sm text-gray-500">
                        Loading equipment...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-75 flex-col items-center justify-center gap-3">
                <p className="text-sm text-red-600">{error}</p>

                <button
                    type="button"
                    onClick={() => void refreshEquipment()}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <p className="text-sm font-medium text-emerald-600">
                    Gym Operations
                </p>
                <h1 className="mt-1 text-2xl font-bold text-gray-900">
                    Equipment Management
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage gym equipment, availability, condition, and maintenance.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statsConfig.map((stat) => (
                    <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.getValue(equipment)}
                        icon={stat.icon}
                        color={stat.color}
                    />
                ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 p-5">
                    <EquipmentToolbar
                        search={search}
                        setSearch={(value) => {
                            setSearch(value);
                            setPage(1);
                        }}
                        category={category}
                        setCategory={(value) => {
                            setCategory(value);
                            setPage(1);
                        }}
                        status={status}
                        setStatus={(value) => {
                            setStatus(value);
                            setPage(1);
                        }}
                        onAdd={() => navigate("/admin/equipment/new")}
                    />
                </div>

                <EquipmentTable
                    equipment={paginatedEquipment}
                    onView={(item) =>
                        navigate(`/admin/equipment/${item.id}`)
                    }
                    onEdit={(item) =>
                        navigate(`/admin/equipment/${item.id}/edit`)
                    }
                    onDelete={setSelectedEquipment}
                />

                <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                        Showing{" "}
                        {filteredEquipment.length === 0
                            ? 0
                            : (currentPage - 1) * PAGE_SIZE + 1}
                        {"–"}
                        {Math.min(
                            currentPage * PAGE_SIZE,
                            filteredEquipment.length
                        )}{" "}
                        of {filteredEquipment.length} records
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => setPage((p) => p - 1)}
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span className="px-2 text-sm text-gray-600">
                            {currentPage} / {totalPages}
                        </span>

                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() => setPage((p) => p + 1)}
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <ConfirmDeleteModal
                open={!!selectedEquipment}
                onClose={() => setSelectedEquipment(null)}
                onConfirm={handleDelete}
                itemType="Equipment"
                itemName={selectedEquipment?.name}
            />
        </div>
    );
}