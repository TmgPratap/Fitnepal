
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import MembershipPlanToolbar from "./MembershipPlanToolbar";
import MembershipPlanTable from "./MembershipPlanTable";
import { useMembershipPlans } from "./Provider/MembershipPlansProvider";
import { ConfirmDeleteModal, useToast } from "../../UI";

const ITEMS_PER_PAGE = 6;

export default function MembershipPlanList() {
    const navigate = useNavigate();
    const { showToast } = useToast();

    const { plans, deletePlan } = useMembershipPlans();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [page, setPage] = useState(1);

    // Delete confirmation state
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

    const filteredPlans = useMemo(() => {
        const query = search.trim().toLowerCase();

        return plans.filter((plan) => {
            const matchesSearch =
                !query ||
                plan.name.toLowerCase().includes(query) ||
                plan.description.toLowerCase().includes(query) ||
                plan.features.some((feature) =>
                    feature.toLowerCase().includes(query)
                );

            const matchesStatus =
                !status || plan.status === status;

            return matchesSearch && matchesStatus;
        });
    }, [plans, search, status]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredPlans.length / ITEMS_PER_PAGE)
    );

    const currentPage = Math.min(page, totalPages);

    const paginatedPlans = filteredPlans.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatus = (value: string) => {
        setStatus(value);
        setPage(1);
    };

    // Open delete confirmation
    const handleDeleteClick = (id: string) => {
        setSelectedPlanId(id);
        setDeleteModalOpen(true);
    };

    // Close delete confirmation
    const handleCloseDeleteModal = () => {
        setDeleteModalOpen(false);
        setSelectedPlanId(null);
    };

    // Confirm deletion
    const handleConfirmDelete = () => {
        if (!selectedPlanId) return;

        const plan = plans.find(
            (item) => item.id === selectedPlanId
        );

        if (!plan) return;

        deletePlan(selectedPlanId);

        setDeleteModalOpen(false);
        setSelectedPlanId(null);

        if (paginatedPlans.length === 1 && currentPage > 1) {
            setPage((value) => Math.max(1, value - 1));
        }

        showToast({
            title: "Membership plan deleted",
            message: `${plan.name} has been removed successfully.`,
            variant: "success",
        });
    };

    const selectedPlan = plans.find(
        (plan) => plan.id === selectedPlanId
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                    Membership Plans
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Create and manage membership plans, pricing,
                    duration, and benefits.
                </p>
            </div>

            <MembershipPlanToolbar
                search={search}
                setSearch={handleSearch}
                status={status}
                setStatus={handleStatus}
                onAdd={() =>
                    navigate("/admin/membership-plans/new")
                }
            />

            <MembershipPlanTable
                plans={paginatedPlans}
                onView={(id) =>
                    navigate(`/admin/membership-plans/${id}`)
                }
                onEdit={(id) =>
                    navigate(`/admin/membership-plans/${id}/edit`)
                }
                onDelete={handleDeleteClick}
            />

            {filteredPlans.length > 0 && (
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Showing{" "}
                        <span className="font-medium text-gray-700">
                            {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                        </span>{" "}
                        to{" "}
                        <span className="font-medium text-gray-700">
                            {Math.min(
                                currentPage * ITEMS_PER_PAGE,
                                filteredPlans.length
                            )}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium text-gray-700">
                            {filteredPlans.length}
                        </span>{" "}
                        plans
                    </p>

                    {totalPages > 1 && (
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setPage((value) =>
                                        Math.max(1, value - 1)
                                    )
                                }
                                className="
                                    rounded-lg
                                    border border-gray-200
                                    bg-white
                                    px-3 py-2
                                    text-sm text-gray-600
                                    transition-all
                                    duration-200
                                    hover:bg-gray-50
                                    active:scale-95
                                    disabled:pointer-events-none
                                    disabled:opacity-40
                                "
                            >
                                Previous
                            </button>

                            <span className="px-2 text-sm text-gray-500">
                                {currentPage} / {totalPages}
                            </span>

                            <button
                                type="button"
                                disabled={currentPage === totalPages}
                                onClick={() =>
                                    setPage((value) =>
                                        Math.min(totalPages, value + 1)
                                    )
                                }
                                className="
                                    rounded-lg
                                    border border-gray-200
                                    bg-white
                                    px-3 py-2
                                    text-sm text-gray-600
                                    transition-all
                                    duration-200
                                    hover:bg-gray-50
                                    active:scale-95
                                    disabled:pointer-events-none
                                    disabled:opacity-40
                                "
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <ConfirmDeleteModal
                open={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                itemName={selectedPlan?.name}
                itemType="Membership Plan"

            />
        </div>
    );
}
