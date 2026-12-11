
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button, ConfirmDeleteModal, useToast } from "../../UI";
import ExerciseTable from "./ExerciseTable";
import ExerciseToolbar from "./ExerciseToolbar";
import { useExercises } from "./Provider/ExercisesProvider";

const ITEMS_PER_PAGE = 6;

function getApiErrorMessage(error: unknown): string {
    if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
    ) {
        const response = (
            error as {
                response?: {
                    data?: {
                        detail?: string;
                        message?: string;
                    };
                };
            }
        ).response;

        return (
            response?.data?.detail ||
            response?.data?.message ||
            "Unable to delete exercise. Please try again."
        );
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Unable to delete exercise. Please try again.";
}

export default function ExerciseList() {
    const navigate = useNavigate();
    const { showToast } = useToast();

    const {
        exercises,
        isLoading,
        error,
        deleteExercise,
        refreshExercises,
    } = useExercises();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [difficulty, setDifficulty] = useState("All");
    const [status, setStatus] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedExerciseId, setSelectedExerciseId] =
        useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        setCurrentPage((page) =>
            Math.min(
                page,
                Math.max(
                    1,
                    Math.ceil(
                        exercises.filter((exercise) => {
                            const query = search.toLowerCase().trim();

                            const matchesSearch =
                                !query ||
                                exercise.name.toLowerCase().includes(query) ||
                                exercise.id.toLowerCase().includes(query) ||
                                exercise.muscleGroup.toLowerCase().includes(query) ||
                                exercise.equipment.some((item) =>
                                    item.toLowerCase().includes(query)
                                );

                            return (
                                matchesSearch &&
                                (category === "All" || exercise.category === category) &&
                                (difficulty === "All" || exercise.difficulty === difficulty) &&
                                (status === "All" || exercise.status === status)
                            );
                        }).length / ITEMS_PER_PAGE
                    )
                )
            )
        );
    }, [exercises, search, category, difficulty, status]);

    const filteredExercises = useMemo(() => {
        const query = search.toLowerCase().trim();

        return exercises.filter((exercise) => {
            const matchesSearch =
                !query ||
                exercise.name.toLowerCase().includes(query) ||
                exercise.id.toLowerCase().includes(query) ||
                exercise.muscleGroup.toLowerCase().includes(query) ||
                exercise.equipment.some((item) =>
                    item.toLowerCase().includes(query)
                );

            return (
                matchesSearch &&
                (category === "All" || exercise.category === category) &&
                (difficulty === "All" || exercise.difficulty === difficulty) &&
                (status === "All" || exercise.status === status)
            );
        });
    }, [exercises, search, category, difficulty, status]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredExercises.length / ITEMS_PER_PAGE)
    );

    const paginatedExercises = filteredExercises.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const clearFilters = () => {
        setSearch("");
        setCategory("All");
        setDifficulty("All");
        setStatus("All");
        setCurrentPage(1);
    };

    const handleDeleteClick = (id: string) => {
        setSelectedExerciseId(id);
        setDeleteModalOpen(true);
    };

    const handleCloseDeleteModal = () => {
        if (isDeleting) return;

        setDeleteModalOpen(false);
        setSelectedExerciseId(null);
    };

    const handleConfirmDelete = async () => {
        if (!selectedExerciseId || isDeleting) return;

        const exercise = exercises.find(
            (item) => item.id === selectedExerciseId
        );

        if (!exercise) return;

        setIsDeleting(true);

        try {
            await deleteExercise(selectedExerciseId);

            setDeleteModalOpen(false);
            setSelectedExerciseId(null);

            showToast({
                title: "Exercise deleted",
                message: `${exercise.name} has been removed successfully.`,
                variant: "success",
            });
        } catch (err) {
            showToast({
                title: "Delete failed",
                message: getApiErrorMessage(err),
                variant: "error",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    const selectedExercise = exercises.find(
        (exercise) => exercise.id === selectedExerciseId
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Exercises
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage your exercise library, equipment, muscle groups, and difficulty levels.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label="Total Exercises"
                    value={exercises.length}
                />
                <StatCard
                    label="Active Exercises"
                    value={exercises.filter((item) => item.status === "Active").length}
                />
                <StatCard
                    label="Strength Exercises"
                    value={exercises.filter((item) => item.category === "Strength").length}
                />
                <StatCard
                    label="Cardio Exercises"
                    value={exercises.filter((item) => item.category === "Cardio").length}
                />
            </div>

            <ExerciseToolbar
                search={search}
                category={category}
                difficulty={difficulty}
                status={status}
                onSearchChange={(value) => {
                    setSearch(value);
                    setCurrentPage(1);
                }}
                onCategoryChange={(value) => {
                    setCategory(value);
                    setCurrentPage(1);
                }}
                onDifficultyChange={(value) => {
                    setDifficulty(value);
                    setCurrentPage(1);
                }}
                onStatusChange={(value) => {
                    setStatus(value);
                    setCurrentPage(1);
                }}
                onClear={clearFilters}
                onAdd={() => navigate("/admin/exercises/new")}
            />

            {isLoading ? (
                <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                    <p className="text-sm text-gray-500">
                        Loading exercises...
                    </p>
                </div>
            ) : error ? (
                <div className="rounded-xl border border-red-200 bg-white px-6 py-12 text-center">
                    <h3 className="text-sm font-semibold text-gray-900">
                        Unable to load exercises
                    </h3>
                    <p className="mt-1 text-sm text-red-600">
                        {error}
                    </p>
                    <Button
                        variant="outline"
                        size="sm"
                        className="mt-4"
                        onClick={() => void refreshExercises()}
                    >
                        Try Again
                    </Button>
                </div>
            ) : paginatedExercises.length > 0 ? (
                <ExerciseTable
                    exercises={paginatedExercises}
                    onView={(id) => navigate(`/admin/exercises/${id}`)}
                    onEdit={(id) => navigate(`/admin/exercises/${id}/edit`)}
                    onDelete={handleDeleteClick}
                />
            ) : (
                <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                    <h3 className="text-sm font-semibold text-gray-900">
                        No exercises found
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Try changing your search or filters.
                    </p>
                    <Button
                        variant="outline"
                        size="sm"
                        className="mt-4"
                        onClick={clearFilters}
                    >
                        Clear Filters
                    </Button>
                </div>
            )}

            {!isLoading && !error && filteredExercises.length > 0 && (
                <div className="flex flex-col gap-3 border-t border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                        Showing{" "}
                        <span className="font-medium text-gray-700">
                            {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                        </span>{" "}
                        to{" "}
                        <span className="font-medium text-gray-700">
                            {Math.min(
                                currentPage * ITEMS_PER_PAGE,
                                filteredExercises.length
                            )}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium text-gray-700">
                            {filteredExercises.length}
                        </span>{" "}
                        exercises
                    </p>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage((page) => Math.max(1, page - 1))
                            }
                        >
                            Previous
                        </Button>

                        <span className="px-2 text-sm text-gray-500">
                            {currentPage} / {totalPages}
                        </span>

                        <Button
                            variant="outline"
                            size="sm"
                            disabled={currentPage === totalPages}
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

            <ConfirmDeleteModal
                open={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                itemName={selectedExercise?.name}
                itemType="Exercise"
            />
        </div>
    );
}

function StatCard({
    label,
    value,
}: {
    label: string;
    value: number;
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
                {value}
            </p>
        </div>
    );
}
