
import {
    CheckCircle2,
    Clock3,
    DollarSign,
    Wrench,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Button,
    Card,
    ConfirmDeleteModal,
    EmptyState,
    Pagination,
} from "../../UI";

import { useToast } from "../../UI";

import MaintenanceTable from "./MaintenanceTable";
import MaintenanceToolbar from "./MaintenanceToolbar";

import { useMaintenance } from "./Provider/MaintenanceProvider";

import type { Maintenance } from "./maintenanceTypes";

export default function MaintenanceList() {
    const navigate = useNavigate();

    const {
        maintenance,
        isLoading,
        error,
        deleteMaintenance,
        refreshMaintenance,
    } = useMaintenance();

    const { showToast } = useToast();

    const [search, setSearch] = useState("");
    const [type, setType] = useState("");
    const [priority, setPriority] = useState("");
    const [status, setStatus] = useState("");

    const [page, setPage] = useState(1);
    const pageSize = 6;

    const [deleteTarget, setDeleteTarget] =
        useState<Maintenance | null>(null);

    const [isDeleting, setIsDeleting] = useState(false);

    const filteredMaintenance = useMemo(() => {
        const query = search.trim().toLowerCase();

        return maintenance.filter((item) => {
            const matchesSearch =
                !query ||
                item.id.toLowerCase().includes(query) ||
                item.equipmentName.toLowerCase().includes(query) ||
                item.equipmentId.toLowerCase().includes(query) ||
                item.assignedTechnician.toLowerCase().includes(query);

            const matchesType =
                !type || item.maintenanceType === type;

            const matchesPriority =
                !priority || item.priority === priority;

            const matchesStatus =
                !status || item.status === status;

            return (
                matchesSearch &&
                matchesType &&
                matchesPriority &&
                matchesStatus
            );
        });
    }, [maintenance, search, type, priority, status]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredMaintenance.length / pageSize)
    );

    const currentPage = Math.min(page, totalPages);

    const paginatedMaintenance =
        filteredMaintenance.slice(
            (currentPage - 1) * pageSize,
            currentPage * pageSize
        );

    const stats = useMemo(() => {
        const completed = maintenance.filter(
            (item) => item.status === "Completed"
        ).length;

        const pending = maintenance.filter(
            (item) => item.status === "Pending"
        ).length;

        const inProgress = maintenance.filter(
            (item) => item.status === "In Progress"
        ).length;

        const totalCost = maintenance.reduce(
            (sum, item) => sum + item.cost,
            0
        );

        return {
            total: maintenance.length,
            completed,
            pending,
            inProgress,
            totalCost,
        };
    }, [maintenance]);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleTypeChange = (value: string) => {
        setType(value);
        setPage(1);
    };

    const handlePriorityChange = (value: string) => {
        setPriority(value);
        setPage(1);
    };

    const handleStatusChange = (value: string) => {
        setStatus(value);
        setPage(1);
    };

    const handleDelete = async () => {
        if (!deleteTarget || isDeleting) return;

        setIsDeleting(true);

        try {
            await deleteMaintenance(deleteTarget.id);

            showToast({
                title: "Maintenance deleted",
                message: `${deleteTarget.id} has been removed successfully.`,
                variant: "success",
            });

            setDeleteTarget(null);
        } catch (error) {
            console.error("Failed to delete maintenance:", error);

            showToast({
                title: "Delete failed",
                message: "Unable to delete maintenance. Please try again.",
                variant: "error",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex min-h-100 items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
                    <p className="text-sm text-gray-500">
                        Loading maintenance records...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-100 flex-col items-center justify-center gap-4">
                <p className="text-sm text-red-600">{error}</p>

                <Button onClick={() => void refreshMaintenance()}>
                    Try Again
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Maintenance
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Schedule, track and manage
                        equipment maintenance.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Card className="p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Total Tasks
                            </p>

                            <p className="mt-1 text-2xl font-semibold text-gray-900">
                                {stats.total}
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                            <Wrench size={20} />
                        </div>
                    </div>
                </Card>

                <Card className="p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Pending
                            </p>

                            <p className="mt-1 text-2xl font-semibold text-gray-900">
                                {stats.pending}
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                            <Clock3 size={20} />
                        </div>
                    </div>
                </Card>

                <Card className="p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Completed
                            </p>

                            <p className="mt-1 text-2xl font-semibold text-gray-900">
                                {stats.completed}
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
                            <CheckCircle2 size={20} />
                        </div>
                    </div>
                </Card>

                <Card className="p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Maintenance Cost
                            </p>

                            <p className="mt-1 text-xl font-semibold text-gray-900">
                                NPR{" "}
                                {stats.totalCost.toLocaleString("en-NP")}
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <DollarSign size={20} />
                        </div>
                    </div>
                </Card>
            </div>

            <MaintenanceToolbar
                search={search}
                onSearchChange={handleSearchChange}
                type={type}
                onTypeChange={handleTypeChange}
                priority={priority}
                onPriorityChange={handlePriorityChange}
                status={status}
                onStatusChange={handleStatusChange}
                onAdd={() =>
                    navigate("/admin/maintenance/new")
                }
            />

            {paginatedMaintenance.length > 0 ? (
                <>
                    <MaintenanceTable
                        data={paginatedMaintenance}
                        onView={(id) =>
                            navigate(`/admin/maintenance/${id}`)
                        }
                        onEdit={(id) =>
                            navigate(`/admin/maintenance/${id}/edit`)
                        }
                        onDelete={setDeleteTarget}
                    />

                    <div className="flex justify-center">
                        <Pagination
                            page={currentPage}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    </div>
                </>
            ) : (
                <EmptyState
                    title="No maintenance records found"
                    description="Try changing your filters or create a new maintenance task."
                    action={
                        <Button
                            onClick={() =>
                                navigate("/admin/maintenance/new")
                            }
                        >
                            <Wrench size={16} />
                            Add Maintenance
                        </Button>
                    }
                />
            )}

            <ConfirmDeleteModal
                open={Boolean(deleteTarget)}
                onClose={() =>
                    !isDeleting && setDeleteTarget(null)
                }
                onConfirm={handleDelete}
                itemName={
                    deleteTarget
                        ? `${deleteTarget.id} - ${deleteTarget.equipmentName}`
                        : undefined
                }
                itemType="Maintenance"
            />
        </div>
    );
}
