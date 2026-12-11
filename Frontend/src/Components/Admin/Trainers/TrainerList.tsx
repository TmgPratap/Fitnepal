
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import TrainerTable from "./TrainerTable";
import TrainerToolbar from "./TrainerToolbar";
import { useTrainers } from "./Provider/TrainersProvider";

import {
    Button,
    ConfirmDeleteModal,
    useToast,
} from "../../UI";

import { getApiErrorMessage } from "../../../Services/api/getApiErrorMessage";

const ITEMS_PER_PAGE = 6;

export default function TrainerList() {
    const navigate = useNavigate();
    const { showToast } = useToast();

    const {
        trainers,
        isLoading,
        error,
        deleteTrainer,
        refreshTrainers,
    } = useTrainers();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [specialization, setSpecialization] = useState("All");

    const [currentPage, setCurrentPage] = useState(1);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedTrainerId, setSelectedTrainerId] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const filteredTrainers = useMemo(() => {
        const query = search.toLowerCase().trim();

        return trainers.filter((trainer) => {
            const matchesSearch =
                !query ||
                trainer.name.toLowerCase().includes(query) ||
                trainer.email.toLowerCase().includes(query) ||
                trainer.id.toLowerCase().includes(query);

            const matchesStatus =
                status === "All" || trainer.status === status;

            const matchesSpecialization =
                specialization === "All" ||
                trainer.specialization === specialization;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesSpecialization
            );
        });
    }, [trainers, search, status, specialization]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredTrainers.length / ITEMS_PER_PAGE)
    );

    const safeCurrentPage = Math.min(currentPage, totalPages);

    const paginatedTrainers = filteredTrainers.slice(
        (safeCurrentPage - 1) * ITEMS_PER_PAGE,
        safeCurrentPage * ITEMS_PER_PAGE
    );

    const clearFilters = () => {
        setSearch("");
        setStatus("All");
        setSpecialization("All");
        setCurrentPage(1);
    };

    const handleDeleteClick = (id: string) => {
        setSelectedTrainerId(id);
        setDeleteModalOpen(true);
    };

    const handleCloseDeleteModal = () => {
        if (isDeleting) return;

        setDeleteModalOpen(false);
        setSelectedTrainerId(null);
    };

    const handleConfirmDelete = async () => {
        if (!selectedTrainerId || isDeleting) return;

        const trainer = trainers.find(
            (item) => item.id === selectedTrainerId
        );

        if (!trainer) return;

        setIsDeleting(true);

        try {
            await deleteTrainer(selectedTrainerId);

            setDeleteModalOpen(false);
            setSelectedTrainerId(null);

            if (
                paginatedTrainers.length === 1 &&
                safeCurrentPage > 1
            ) {
                setCurrentPage((page) => Math.max(1, page - 1));
            }

            showToast({
                title: "Trainer deactivated",
                message: `${trainer.name}'s account has been deactivated successfully.`,
                variant: "success",
            });
        } catch (error) {
            showToast({
                title: "Unable to deactivate trainer",
                message: getApiErrorMessage(error),
                variant: "error",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    const selectedTrainer = trainers.find(
        (trainer) => trainer.id === selectedTrainerId
    );

    // Initial loading state
    if (isLoading && trainers.length === 0) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />

                    <p className="mt-3 text-sm text-gray-500">
                        Loading trainers...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Trainers
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Manage trainers, specializations,
                    and assigned members.
                </p>
            </div>

            {/* Toolbar */}
            <TrainerToolbar
                search={search}
                status={status}
                specialization={specialization}
                onSearchChange={(value) => {
                    setSearch(value);
                    setCurrentPage(1);
                }}
                onStatusChange={(value) => {
                    setStatus(value);
                    setCurrentPage(1);
                }}
                onSpecializationChange={(value) => {
                    setSpecialization(value);
                    setCurrentPage(1);
                }}
                onClear={clearFilters}
                onAdd={() => navigate("/admin/trainers/new")}
            />

            {/* API Error */}
            {error && (
                <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-medium text-red-800">
                            Unable to load trainers
                        </p>

                        <p className="mt-1 text-sm text-red-600">
                            {typeof error === "string"
                                ? error
                                : "Something went wrong while loading trainer data."}
                        </p>
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        loading={isLoading}
                        onClick={() => refreshTrainers()}
                    >
                        Retry
                    </Button>
                </div>
            )}

            {/* Trainer Table */}
            {paginatedTrainers.length > 0 ? (
                <TrainerTable
                    trainers={paginatedTrainers}
                    onView={(id) =>
                        navigate(`/admin/trainers/${id}`)
                    }
                    onEdit={(id) =>
                        navigate(`/admin/trainers/${id}/edit`)
                    }
                    onDelete={handleDeleteClick}
                />
            ) : (
                <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                    <h3 className="text-sm font-semibold text-gray-900">
                        {trainers.length === 0
                            ? "No trainers available"
                            : "No trainers found"}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        {trainers.length === 0
                            ? "Add your first trainer to get started."
                            : "Try adjusting your search or filters."}
                    </p>

                    {trainers.length === 0 ? (
                        <Button
                            size="sm"
                            className="mt-4"
                            onClick={() => navigate("/admin/trainers/new")}
                        >
                            Add Trainer
                        </Button>
                    ) : (
                        <Button
                            variant="outline"
                            size="sm"
                            className="mt-4"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </Button>
                    )}
                </div>
            )}

            {/* Pagination */}
            {filteredTrainers.length > 0 && (
                <div className="flex flex-col gap-3 border-t border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                        Showing{" "}
                        <span className="font-medium text-gray-700">
                            {(safeCurrentPage - 1) * ITEMS_PER_PAGE + 1}
                        </span>{" "}
                        to{" "}
                        <span className="font-medium text-gray-700">
                            {Math.min(
                                safeCurrentPage * ITEMS_PER_PAGE,
                                filteredTrainers.length
                            )}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium text-gray-700">
                            {filteredTrainers.length}
                        </span>{" "}
                        trainers
                    </p>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={safeCurrentPage === 1}
                            onClick={() =>
                                setCurrentPage((page) =>
                                    Math.max(1, page - 1)
                                )
                            }
                        >
                            Previous
                        </Button>

                        <span className="px-2 text-sm text-gray-500">
                            {safeCurrentPage} / {totalPages}
                        </span>

                        <Button
                            variant="outline"
                            size="sm"
                            disabled={safeCurrentPage === totalPages}
                            onClick={() =>
                                setCurrentPage((page) =>
                                    Math.min(totalPages, page + 1)
                                )
                            }
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <ConfirmDeleteModal
                open={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                itemName={selectedTrainer?.name}
                itemType="Trainer"
            />
        </div>
    );
}
