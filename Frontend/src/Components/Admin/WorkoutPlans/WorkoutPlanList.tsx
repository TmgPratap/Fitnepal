
import { useEffect, useMemo, useState } from "react";
import { Activity, ClipboardList, Dumbbell, Users } from "lucide-react";

import { Button, ConfirmDeleteModal, useToast } from "../../UI";
import { useWorkoutPlans } from "./Provider/WorkoutPlansProvider";

import WorkoutPlanToolbar from "./WorkoutPlanToolbar";
import WorkoutPlanTable from "./WorkoutPlanTable";

import { getApiErrorMessage } from "../../../Services/api/getApiErrorMessage";

import type {
    WorkoutDifficulty,
    WorkoutGoal,
    WorkoutPlan,
    WorkoutPlanStatus,
} from "./workoutPlanTypes";

const ITEMS_PER_PAGE = 6;

function StatCard({
    title,
    value,
    icon: Icon,
    color,
}: {
    title: string;
    value: number;
    icon: typeof Activity;
    color: string;
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <div className={`rounded-lg p-2 ${color}`}>
                    <Icon size={19} />
                </div>
            </div>

            <p className="mt-3 text-2xl font-semibold text-gray-900">
                {value}
            </p>
        </div>
    );
}

export default function WorkoutPlanList() {
    const {
        plans,
        isLoading,
        error,
        deletePlan,
        refreshPlans,
    } = useWorkoutPlans();

    const { showToast } = useToast();

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] =
        useState<WorkoutPlanStatus | "All">("All");
    const [selectedGoal, setSelectedGoal] =
        useState<WorkoutGoal | "All">("All");
    const [selectedDifficulty, setSelectedDifficulty] =
        useState<WorkoutDifficulty | "All">("All");

    const [currentPage, setCurrentPage] = useState(1);
    const [planToDelete, setPlanToDelete] = useState<WorkoutPlan | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // --------------------------------------------------
    // Filter workout plans
    // --------------------------------------------------

    const filteredPlans = useMemo(() => {
        const query = searchQuery.toLowerCase().trim();

        return plans.filter((plan) => {
            const matchesSearch =
                !query ||
                plan.name.toLowerCase().includes(query) ||
                plan.id.toLowerCase().includes(query) ||
                plan.assignedTrainer.toLowerCase().includes(query) ||
                plan.goal.toLowerCase().includes(query);

            const matchesStatus =
                selectedStatus === "All" || plan.status === selectedStatus;

            const matchesGoal =
                selectedGoal === "All" || plan.goal === selectedGoal;

            const matchesDifficulty =
                selectedDifficulty === "All" ||
                plan.difficulty === selectedDifficulty;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesGoal &&
                matchesDifficulty
            );
        });
    }, [
        plans,
        searchQuery,
        selectedStatus,
        selectedGoal,
        selectedDifficulty,
    ]);

    // --------------------------------------------------
    // Pagination
    // --------------------------------------------------

    const totalPages = Math.max(
        1,
        Math.ceil(filteredPlans.length / ITEMS_PER_PAGE)
    );

    useEffect(() => {
        setCurrentPage((page) => Math.min(page, totalPages));
    }, [totalPages]);

    const paginatedPlans = filteredPlans.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    // --------------------------------------------------
    // Statistics
    // --------------------------------------------------

    const activePlans = plans.filter(
        (plan) => plan.status === "Active"
    ).length;

    const totalExercises = plans.reduce(
        (total, plan) => total + plan.exercises.length,
        0
    );

    const uniqueTrainers = new Set(
        plans.map((plan) => plan.assignedTrainerId ?? plan.assignedTrainer)
    ).size;

    // --------------------------------------------------
    // Delete workout plan
    // --------------------------------------------------

    const handleDelete = async () => {
        if (!planToDelete || isDeleting) return;

        setIsDeleting(true);

        try {
            await deletePlan(planToDelete.id);

            showToast({
                title: "Workout plan deleted",
                message: `${planToDelete.name} has been deleted successfully.`,
                variant: "success",
            });

            setPlanToDelete(null);
        } catch (err) {
            showToast({
                title: "Unable to delete workout plan",
                message: getApiErrorMessage(err),
                variant: "error",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    // --------------------------------------------------
    // Filter change
    // --------------------------------------------------

    const handleFilterChange = (callback: () => void) => {
        callback();
        setCurrentPage(1);
    };

    // --------------------------------------------------
    // Loading state
    // --------------------------------------------------

    if (isLoading) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <p className="text-sm text-gray-500">
                    Loading workout plans...
                </p>
            </div>
        );
    }

    // --------------------------------------------------
    // Error state
    // --------------------------------------------------

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Unable to load workout plans
                </h2>

                <p className="mt-2 text-sm text-red-600">
                    {error}
                </p>

                <Button
                    type="button"
                    className="mt-4"
                    onClick={() => void refreshPlans()}
                >
                    Retry
                </Button>
            </div>
        );
    }

    // --------------------------------------------------
    // Render
    // --------------------------------------------------

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Workout Plans
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Create, manage, and organize gym workout programs.
                </p>
            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Plans"
                    value={plans.length}
                    icon={ClipboardList}
                    color="bg-emerald-50 text-emerald-600"
                />

                <StatCard
                    title="Active Plans"
                    value={activePlans}
                    icon={Activity}
                    color="bg-blue-50 text-blue-600"
                />

                <StatCard
                    title="Total Exercises"
                    value={totalExercises}
                    icon={Dumbbell}
                    color="bg-purple-50 text-purple-600"
                />

                <StatCard
                    title="Assigned Trainers"
                    value={uniqueTrainers}
                    icon={Users}
                    color="bg-amber-50 text-amber-600"
                />
            </div>

            {/* Toolbar and Table */}

            <div>
                <WorkoutPlanToolbar
                    searchQuery={searchQuery}
                    setSearchQuery={(value) =>
                        handleFilterChange(() => setSearchQuery(value))
                    }
                    selectedStatus={selectedStatus}
                    setSelectedStatus={(value) =>
                        handleFilterChange(() => setSelectedStatus(value))
                    }
                    selectedGoal={selectedGoal}
                    setSelectedGoal={(value) =>
                        handleFilterChange(() => setSelectedGoal(value))
                    }
                    selectedDifficulty={selectedDifficulty}
                    setSelectedDifficulty={(value) =>
                        handleFilterChange(() => setSelectedDifficulty(value))
                    }
                />

                <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Showing{" "}
                        <span className="font-medium text-gray-800">
                            {filteredPlans.length === 0
                                ? 0
                                : (currentPage - 1) * ITEMS_PER_PAGE + 1}
                            {" - "}
                            {Math.min(
                                currentPage * ITEMS_PER_PAGE,
                                filteredPlans.length
                            )}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium text-gray-800">
                            {filteredPlans.length}
                        </span>{" "}
                        workout plans
                    </p>
                </div>

                <WorkoutPlanTable
                    plans={paginatedPlans}
                    onDelete={setPlanToDelete}
                />

                {/* Pagination */}

                {totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                            Page {currentPage} of {totalPages}
                        </p>

                        <div className="flex gap-2">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage((page) => page - 1)
                                }
                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <button
                                type="button"
                                disabled={currentPage === totalPages}
                                onClick={() =>
                                    setCurrentPage((page) => page + 1)
                                }
                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Delete Confirmation */}

            <ConfirmDeleteModal
                open={!!planToDelete}
                onClose={() => {
                    if (!isDeleting) setPlanToDelete(null);
                }}
                onConfirm={handleDelete}
                itemName={planToDelete?.name}
                itemType="Workout Plan"
            />
        </div>
    );
}
