
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    CalendarDays,
    Clock,
    Dumbbell,
    Pencil,
    UserRound,
    ClipboardList,
    Trash2,
} from "lucide-react";

import { Button, useToast } from "../../../UI";

import { useDailyWorkoutAssignments } from "../Provider/DailyWorkoutAssignmentsProvider";

import { getApiErrorMessage } from "../../../../Services/api/getApiErrorMessage";

import DailyAssignmentStatusBadge from "./DailyAssignmentStatusBadge";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const DAY_ORDER = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

function formatDate(date: string) {
    if (!date) return "Not available";

    const datePart = date.slice(0, 10);
    const parsedDate = new Date(`${datePart}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Not available";
    }

    return parsedDate.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function sortDays(a: string, b: string) {
    const indexA = DAY_ORDER.indexOf(a);
    const indexB = DAY_ORDER.indexOf(b);

    const positionA = indexA === -1 ? DAY_ORDER.length : indexA;
    const positionB = indexB === -1 ? DAY_ORDER.length : indexB;

    if (positionA !== positionB) {
        return positionA - positionB;
    }

    return a.localeCompare(b);
}

// --------------------------------------------------
// Component
// --------------------------------------------------

export default function DailyAssignmentDetails() {
    const { assignmentId } = useParams();
    const navigate = useNavigate();

    const {
        assignments,
        isLoading,
        error,
        deleteAssignment,
        refreshAssignments,
    } = useDailyWorkoutAssignments();

    const { showToast } = useToast();

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const assignment = assignments.find(
        (item) => item.id === assignmentId
    );

    // --------------------------------------------------
    // Group exercises by day
    // --------------------------------------------------

    const exercisesByDay = useMemo(() => {
        if (!assignment) return {};

        return assignment.exercises.reduce<
            Record<string, typeof assignment.exercises>
        >((groups, exercise) => {
            const day = exercise.day?.trim() || "Unspecified Day";

            if (!groups[day]) {
                groups[day] = [];
            }

            groups[day].push(exercise);

            return groups;
        }, {});
    }, [assignment]);

    const sortedDays = useMemo(
        () => Object.keys(exercisesByDay).sort(sortDays),
        [exercisesByDay]
    );

    // --------------------------------------------------
    // Delete assignment
    // --------------------------------------------------

    const handleDelete = async () => {
        if (!assignment) return;

        setIsDeleting(true);

        try {
            await deleteAssignment(assignment.id);

            showToast({
                title: "Assignment deleted",
                message: "The daily workout assignment was deleted successfully.",
                variant: "success",
            });

            navigate("/admin/daily-assignments", {
                replace: true,
            });
        } catch (err) {
            showToast({
                title: "Unable to delete assignment",
                message: getApiErrorMessage(err),
                variant: "error",
            });
        } finally {
            setIsDeleting(false);
            setShowDeleteModal(false);
        }
    };

    // --------------------------------------------------
    // Loading
    // --------------------------------------------------

    if (isLoading) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-gray-200 border-t-emerald-600" />

                <p className="mt-3 text-sm text-gray-500">
                    Loading assignment details...
                </p>
            </div>
        );
    }

    // --------------------------------------------------
    // Error
    // --------------------------------------------------

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Unable to load assignment
                </h2>

                <p className="mt-2 text-sm text-red-600">
                    {error}
                </p>

                <div className="mt-4 flex justify-center gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                            navigate("/admin/daily-assignments")
                        }
                    >
                        Back
                    </Button>

                    <Button
                        type="button"
                        onClick={() => void refreshAssignments()}
                    >
                        Retry
                    </Button>
                </div>
            </div>
        );
    }

    // --------------------------------------------------
    // Not found
    // --------------------------------------------------

    if (!assignment) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Assignment not found
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    This assignment may have been deleted or does not exist.
                </p>

                <Link
                    to="/admin/daily-assignments"
                    className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700"
                >
                    Back to Daily Assignments
                </Link>
            </div>
        );
    }

    // --------------------------------------------------
    // Main UI
    // --------------------------------------------------

    return (
        <div className="mx-auto max-w-5xl space-y-6">

            {/* Page Header */}

            <div>
                <Link
                    to="/admin/daily-assignments"
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
                >
                    <ArrowLeft size={17} />
                    Back to Daily Assignments
                </Link>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="text-2xl font-semibold text-gray-900">
                                Daily Workout Assignment
                            </h1>

                            <DailyAssignmentStatusBadge
                                status={assignment.status}
                            />
                        </div>

                        <p className="mt-2 break-all text-sm text-gray-500">
                            Assignment ID: {assignment.id}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {assignment.status === "Assigned" && (
                            <Link
                                to={`/admin/daily-assignments/${assignment.id}/edit`}
                            >
                                <Button>
                                    <Pencil size={16} className="mr-2" />
                                    Edit Assignment
                                </Button>
                            </Link>
                        )}

                        <Button
                            type="button"
                            variant="danger"
                            onClick={() => setShowDeleteModal(true)}
                        >
                            <Trash2 size={16} className="mr-2" />
                            Delete
                        </Button>
                    </div>
                </div>
            </div>

            {/* Assignment Overview */}

            <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                <h2 className="font-semibold text-gray-900">
                    Assignment Overview
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Member */}

                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                            <UserRound size={19} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-gray-500">
                                Member
                            </p>

                            <p className="mt-1 wrap-break-word text-sm font-medium text-gray-900">
                                {assignment.memberName}
                            </p>

                            <p className="mt-1 break-all text-xs text-gray-500">
                                ID: {assignment.memberId}
                            </p>
                        </div>
                    </div>

                    {/* Workout Plan */}

                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                            <Dumbbell size={19} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-gray-500">
                                Workout Plan
                            </p>

                            <p className="mt-1 wrap-break-word text-sm font-medium text-gray-900">
                                {assignment.workoutPlanName}
                            </p>
                        </div>
                    </div>

                    {/* Trainer */}

                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                            <UserRound size={19} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-gray-500">
                                Trainer
                            </p>

                            <p className="mt-1 wrap-break-word text-sm font-medium text-gray-900">
                                {assignment.trainerName}
                            </p>
                        </div>
                    </div>

                    {/* Scheduled Date */}

                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                            <CalendarDays size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Scheduled Date
                            </p>

                            <p className="mt-1 text-sm font-medium text-gray-900">
                                {formatDate(assignment.scheduledDate)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                    <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                        {assignment.exercises.length} exercise entries
                    </span>

                    <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                        Created {formatDate(assignment.createdAt)}
                    </span>

                    <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                        Updated {formatDate(assignment.updatedAt)}
                    </span>
                </div>
            </section>

            {/* Assigned Exercises */}

            <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Assigned Exercises
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            A snapshot of the exercises copied from the workout plan.
                        </p>
                    </div>

                    <div className="shrink-0 rounded-lg bg-emerald-50 p-2 text-emerald-600">
                        <ClipboardList size={20} />
                    </div>
                </div>

                {sortedDays.length === 0 ? (
                    <div className="rounded-lg bg-gray-50 p-6 text-center">
                        <Dumbbell
                            size={25}
                            className="mx-auto text-gray-400"
                        />

                        <p className="mt-3 text-sm text-gray-500">
                            No exercises were included in this assignment.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {sortedDays.map((day) => (
                            <div
                                key={day}
                                className="overflow-hidden rounded-xl border border-gray-200"
                            >
                                {/* Day Header */}

                                <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-3">
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        {day}
                                    </h3>

                                    <span className="text-xs text-gray-500">
                                        {exercisesByDay[day].length} exercises
                                    </span>
                                </div>

                                {/* Exercise Items */}

                                <div className="divide-y divide-gray-100">
                                    {exercisesByDay[day].map(
                                        (exercise, index) => (
                                            <div
                                                key={exercise.id}
                                                className="px-4 py-4"
                                            >
                                                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-sm font-semibold text-emerald-700">
                                                            {index + 1}
                                                        </div>

                                                        <div className="min-w-0">
                                                            <p className="wrap-break-word text-sm font-medium text-gray-900">
                                                                {exercise.exerciseName}
                                                            </p>

                                                            <p className="mt-1 text-xs text-gray-500">
                                                                {exercise.sets} sets ·{" "}
                                                                {exercise.reps} reps
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex shrink-0 items-center gap-2 text-xs text-gray-500">
                                                        <Clock size={14} />

                                                        {exercise.rest > 0
                                                            ? `${exercise.rest} seconds rest`
                                                            : "No rest specified"}
                                                    </div>
                                                </div>

                                                {/* Instructions */}

                                                {exercise.instructions.length > 0 && (
                                                    <div className="ml-11 mt-3 rounded-lg bg-gray-50 p-3">
                                                        <p className="mb-2 text-xs font-semibold text-gray-700">
                                                            Instructions
                                                        </p>

                                                        <ol className="list-inside list-decimal space-y-1">
                                                            {exercise.instructions.map(
                                                                (instruction, instructionIndex) => (
                                                                    <li
                                                                        key={`${exercise.id}-instruction-${instructionIndex}`}
                                                                        className="text-xs leading-5 text-gray-600"
                                                                    >
                                                                        {instruction}
                                                                    </li>
                                                                )
                                                            )}
                                                        </ol>
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Assignment Notes */}

            <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                <h2 className="font-semibold text-gray-900">
                    Assignment Notes
                </h2>

                {assignment.notes?.trim() ? (
                    <p className="mt-3 whitespace-pre-wrap wrap-break-word text-sm leading-6 text-gray-600">
                        {assignment.notes}
                    </p>
                ) : (
                    <p className="mt-3 text-sm italic text-gray-400">
                        No additional notes provided.
                    </p>
                )}
            </section>

            {/* Delete Confirmation Modal */}

            {showDeleteModal && (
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
                                        {assignment.memberName}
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
                                onClick={() => setShowDeleteModal(false)}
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
