
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
    CalendarDays,
    CheckCircle2,
    Clock,
    Dumbbell,
    RefreshCw,
    Trash2,
    X,
} from "lucide-react";

import { Button, useToast } from "../../../UI";

import { useDailyWorkoutAssignments } from "../Provider/DailyWorkoutAssignmentsProvider";

import type {
    DailyWorkoutAssignment,
    DailyWorkoutAssignmentStatus,
} from "../../../../Services/api/dailyWorkoutAssignmentApi";

import { getApiErrorMessage } from "../../../../Services/api/getApiErrorMessage";

import DailyAssignmentToolbar from "./DailyAssignmentToolbar";
import DailyAssignmentTable from "./DailyAssignmentTable";

const PAGE_SIZE = 6;

interface StatCardProps {
    title: string;
    value: number;
    icon: ReactNode;
    color: string;
}

function StatCard({ title, value, icon, color }: StatCardProps) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-500">{title}</p>
                    <p className="mt-2 text-2xl font-semibold text-gray-900">
                        {value}
                    </p>
                </div>

                <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
                >
                    {icon}
                </div>
            </div>
        </div>
    );
}

export default function DailyAssignmentList() {
    const {
        assignments,
        isLoading,
        error,
        deleteAssignment,
        refreshAssignments,
    } = useDailyWorkoutAssignments();

    const { showToast } = useToast();

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState<
        DailyWorkoutAssignmentStatus | "All"
    >("All");
    const [selectedDate, setSelectedDate] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const [assignmentToDelete, setAssignmentToDelete] =
        useState<DailyWorkoutAssignment | null>(null);

    const [isDeleting, setIsDeleting] = useState(false);

    const filteredAssignments = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return assignments.filter((assignment) => {
            const matchesSearch =
                !query ||
                assignment.memberName.toLowerCase().includes(query) ||
                assignment.trainerName.toLowerCase().includes(query) ||
                assignment.workoutPlanName.toLowerCase().includes(query) ||
                assignment.memberId.toLowerCase().includes(query);

            const matchesStatus =
                selectedStatus === "All" ||
                assignment.status === selectedStatus;

            const matchesDate =
                !selectedDate ||
                assignment.scheduledDate === selectedDate;

            return matchesSearch && matchesStatus && matchesDate;
        });
    }, [assignments, searchQuery, selectedStatus, selectedDate]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredAssignments.length / PAGE_SIZE)
    );

    useEffect(() => {
        setCurrentPage((page) => Math.min(page, totalPages));
    }, [totalPages]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedStatus, selectedDate]);

    const paginatedAssignments = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;

        return filteredAssignments.slice(
            startIndex,
            startIndex + PAGE_SIZE
        );
    }, [filteredAssignments, currentPage]);

    const stats = useMemo(
        () => ({
            total: assignments.length,
            assigned: assignments.filter(
                (item) => item.status === "Assigned"
            ).length,
            inProgress: assignments.filter(
                (item) => item.status === "In Progress"
            ).length,
            completed: assignments.filter(
                (item) => item.status === "Completed"
            ).length,
        }),
        [assignments]
    );

    const handleDelete = async () => {
        if (!assignmentToDelete) return;

        setIsDeleting(true);

        try {
            await deleteAssignment(assignmentToDelete.id);

            showToast({
                title: "Assignment deleted",
                message: "The daily workout assignment was deleted successfully.",
                variant: "success",
            });

            setAssignmentToDelete(null);
        } catch (err) {
            showToast({
                title: "Unable to delete assignment",
                message: getApiErrorMessage(err),
                variant: "error",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedStatus("All");
        setSelectedDate("");
        setCurrentPage(1);
    };

    const hasFilters =
        searchQuery.trim() !== "" ||
        selectedStatus !== "All" ||
        selectedDate !== "";

    if (isLoading) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-gray-200 border-t-emerald-600" />

                <p className="mt-3 text-sm text-gray-500">
                    Loading daily assignments...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Unable to load daily assignments
                </h2>

                <p className="mt-2 text-sm text-red-600">{error}</p>

                <Button
                    type="button"
                    variant="outline"
                    className="mt-5"
                    onClick={() => void refreshAssignments()}
                >
                    <RefreshCw size={16} className="mr-2" />
                    Try Again
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Daily Workout Assignments
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Assign workout plans to members for specific training days.
                    </p>
                </div>

            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Assignments"
                    value={stats.total}
                    icon={<CalendarDays size={21} />}
                    color="bg-blue-50 text-blue-600"
                />

                <StatCard
                    title="Assigned"
                    value={stats.assigned}
                    icon={<Clock size={21} />}
                    color="bg-amber-50 text-amber-600"
                />

                <StatCard
                    title="In Progress"
                    value={stats.inProgress}
                    icon={<Dumbbell size={21} />}
                    color="bg-violet-50 text-violet-600"
                />

                <StatCard
                    title="Completed"
                    value={stats.completed}
                    icon={<CheckCircle2 size={21} />}
                    color="bg-emerald-50 text-emerald-600"
                />
            </div>

            {/* Filters */}
            <DailyAssignmentToolbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
            />

            {/* Results Summary */}
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="text-sm text-gray-500">
                    Showing{" "}
                    <span className="font-medium text-gray-800">
                        {filteredAssignments.length === 0
                            ? 0
                            : (currentPage - 1) * PAGE_SIZE + 1}
                        {"–"}
                        {Math.min(
                            currentPage * PAGE_SIZE,
                            filteredAssignments.length
                        )}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium text-gray-800">
                        {filteredAssignments.length}
                    </span>{" "}
                    assignments
                </p>

                {hasFilters && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700"
                    >
                        <X size={15} />
                        Clear filters
                    </button>
                )}
            </div>

            {/* Assignments Table */}
            <DailyAssignmentTable
                assignments={paginatedAssignments}
                onDelete={setAssignmentToDelete}
            />

            {/* Pagination */}
            {filteredAssignments.length > PAGE_SIZE && (
                <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                    <p className="text-sm text-gray-500">
                        Page {currentPage} of {totalPages}
                    </p>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage((page) => Math.max(1, page - 1))
                            }
                        >
                            Previous
                        </Button>

                        <Button
                            type="button"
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

            {/* Delete Confirmation Modal */}
            {assignmentToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-assignment-title"
                        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
                    >
                        <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                                <Trash2 size={21} />
                            </div>

                            <div>
                                <h2
                                    id="delete-assignment-title"
                                    className="text-lg font-semibold text-gray-900"
                                >
                                    Delete Assignment?
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    Are you sure you want to delete the workout
                                    assignment for{" "}
                                    <span className="font-medium text-gray-800">
                                        {assignmentToDelete.memberName}
                                    </span>
                                    ? This action cannot be undone.
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col-reverse justify-end gap-3 sm:flex-row">
                            <Button
                                type="button"
                                variant="outline"
                                disabled={isDeleting}
                                onClick={() => setAssignmentToDelete(null)}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="button"
                                variant="danger"
                                loading={isDeleting}
                                disabled={isDeleting}
                                onClick={() => void handleDelete()}
                            >
                                Delete Assignment
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
