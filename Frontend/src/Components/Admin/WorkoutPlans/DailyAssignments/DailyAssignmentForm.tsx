
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Dumbbell,
    UserRound,
} from "lucide-react";

import { Button, useToast } from "../../../UI";

import { useMembers } from "../../Members/Provider/MembersProvider";
import { useWorkoutPlans } from "../Provider/WorkoutPlansProvider";
import { useDailyWorkoutAssignments } from "../Provider/DailyWorkoutAssignmentsProvider";

import type {
    DailyWorkoutAssignmentFormData,
    DailyWorkoutAssignmentUpdateData,
} from "../../../../Services/api/dailyWorkoutAssignmentApi";

import { getApiErrorMessage } from "../../../../Services/api/getApiErrorMessage";

const inputClass =
    "mt-1.5 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "text-sm font-medium text-gray-700";

function getTodayDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export default function DailyAssignmentForm() {
    const navigate = useNavigate();
    const { assignmentId } = useParams();

    const isEditing = Boolean(assignmentId);

    const {
        members,
        isLoading: membersLoading,
        error: membersError,
        refreshMembers,
    } = useMembers();

    const {
        plans,
        isLoading: plansLoading,
        error: plansError,
        refreshPlans,
    } = useWorkoutPlans();

    const {
        assignments,
        isLoading: assignmentsLoading,
        error: assignmentsError,
        addAssignment,
        updateAssignment,
        refreshAssignments,
    } = useDailyWorkoutAssignments();

    const { showToast } = useToast();

    const existingAssignment = assignmentId
        ? assignments.find((item) => item.id === assignmentId)
        : undefined;

    const [memberId, setMemberId] = useState("");
    const [workoutPlanId, setWorkoutPlanId] = useState("");
    const [scheduledDate, setScheduledDate] = useState(getTodayDate());
    const [notes, setNotes] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);

    const selectedPlan = useMemo(
        () => plans.find((plan) => plan.id === workoutPlanId),
        [plans, workoutPlanId]
    );

    const selectedMember = useMemo(
        () => members.find((member) => member.id === memberId),
        [members, memberId]
    );

    useEffect(() => {
        if (!isEditing || !existingAssignment) return;

        setMemberId(existingAssignment.memberId);
        setWorkoutPlanId(existingAssignment.workoutPlanId);
        setScheduledDate(existingAssignment.scheduledDate);
        setNotes(existingAssignment.notes);
    }, [isEditing, existingAssignment]);

    const activeMembers = members.filter(
        (member) => member.status === "Active"
    );

    const activePlans = plans.filter(
        (plan) =>
            plan.status === "Active" &&
            Boolean(plan.assignedTrainerId) &&
            plan.exercises.length > 0
    );

    const validate = () => {
        const nextErrors: Record<string, string> = {};

        if (!isEditing && !memberId) {
            nextErrors.memberId = "Please select a member.";
        }

        if (!isEditing && !workoutPlanId) {
            nextErrors.workoutPlanId = "Please select a workout plan.";
        }

        if (!scheduledDate) {
            nextErrors.scheduledDate = "Please select a scheduled date.";
        } else if (scheduledDate < getTodayDate()) {
            nextErrors.scheduledDate = "You cannot assign a workout for a past date.";
        }

        if (
            !isEditing &&
            memberId &&
            !activeMembers.some((member) => member.id === memberId)
        ) {
            nextErrors.memberId = "Please select an active member.";
        }

        if (
            !isEditing &&
            workoutPlanId &&
            !activePlans.some((plan) => plan.id === workoutPlanId)
        ) {
            nextErrors.workoutPlanId =
                "Please select an active plan with an assigned trainer and exercises.";
        }

        if (
            !isEditing &&
            selectedPlan &&
            !selectedPlan.assignedTrainerId
        ) {
            nextErrors.workoutPlanId =
                "The selected plan does not have an assigned trainer.";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validate()) {
            showToast({
                title: "Check the form",
                message: "Please correct the highlighted fields.",
                variant: "warning",
            });
            return;
        }

        setIsSaving(true);

        try {
            if (isEditing && assignmentId) {
                const updateData: DailyWorkoutAssignmentUpdateData = {
                    scheduledDate,
                    notes: notes.trim(),
                };

                await updateAssignment(assignmentId, updateData);

                showToast({
                    title: "Assignment updated",
                    message: "The daily workout assignment has been updated.",
                    variant: "success",
                });
            } else {
                if (!selectedPlan?.assignedTrainerId) {
                    throw new Error(
                        "The selected workout plan does not have an assigned trainer."
                    );
                }

                const formData: DailyWorkoutAssignmentFormData = {
                    memberId,
                    trainerId: selectedPlan.assignedTrainerId,
                    workoutPlanId,
                    scheduledDate,
                    notes: notes.trim(),
                };

                await addAssignment(formData);

                showToast({
                    title: "Workout assigned",
                    message: `The workout has been assigned to ${selectedMember?.name ?? "the member"}.`,
                    variant: "success",
                });
            }

            navigate("/admin/daily-assignments");
        } catch (err) {
            showToast({
                title: "Unable to save assignment",
                message: getApiErrorMessage(err),
                variant: "error",
            });
        } finally {
            setIsSaving(false);
        }
    };

    if (
        (isEditing && assignmentsLoading) ||
        membersLoading ||
        plansLoading
    ) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-gray-200 border-t-emerald-600" />
                <p className="mt-3 text-sm text-gray-500">
                    Loading assignment form...
                </p>
            </div>
        );
    }

    const loadingError =
        membersError || plansError || (isEditing ? assignmentsError : null);

    if (loadingError) {
        return (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Unable to load assignment data
                </h2>
                <p className="mt-2 text-sm text-red-600">{loadingError}</p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {membersError && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => void refreshMembers()}
                        >
                            Retry Members
                        </Button>
                    )}
                    {plansError && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => void refreshPlans()}
                        >
                            Retry Workout Plans
                        </Button>
                    )}
                    {isEditing && assignmentsError && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => void refreshAssignments()}
                        >
                            Retry Assignments
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    if (isEditing && !existingAssignment) {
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
                    className="mt-4 inline-block text-sm font-medium text-emerald-600"
                >
                    Back to Daily Assignments
                </Link>
            </div>
        );
    }

    if (isEditing && existingAssignment?.status !== "Assigned") {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    This assignment cannot be edited
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                    Only assignments with the Assigned status can be edited.
                </p>
                <Link
                    to={`/admin/daily-assignments/${assignmentId}`}
                    className="mt-4 inline-block text-sm font-medium text-emerald-600"
                >
                    View Assignment
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div>
                <Link
                    to="/admin/daily-assignments"
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
                >
                    <ArrowLeft size={17} />
                    Back to Daily Assignments
                </Link>

                <h1 className="text-2xl font-semibold text-gray-900">
                    {isEditing ? "Edit Daily Assignment" : "Assign Daily Workout"}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    {isEditing
                        ? "Update the scheduled date or assignment notes."
                        : "Select a member and an active workout plan for the training day."}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                    <div className="mb-5">
                        <h2 className="font-semibold text-gray-900">
                            Assignment Information
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Choose who will perform the workout and which plan they will follow.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Member *
                            </label>
                            <select
                                value={memberId}
                                onChange={(event) => {
                                    setMemberId(event.target.value);
                                    setErrors((current) => ({
                                        ...current,
                                        memberId: "",
                                    }));
                                }}
                                disabled={isEditing || isSaving}
                                className={inputClass}
                            >
                                <option value="">Select a member</option>
                                {activeMembers.map((member) => (
                                    <option key={member.id} value={member.id}>
                                        {member.name}
                                    </option>
                                ))}
                            </select>
                            {errors.memberId && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.memberId}
                                </p>
                            )}
                            {!isEditing && activeMembers.length === 0 && (
                                <p className="mt-1 text-xs text-amber-600">
                                    No active members are available.
                                </p>
                            )}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Workout Plan *
                            </label>
                            <select
                                value={workoutPlanId}
                                onChange={(event) => {
                                    setWorkoutPlanId(event.target.value);
                                    setErrors((current) => ({
                                        ...current,
                                        workoutPlanId: "",
                                    }));
                                }}
                                disabled={isEditing || isSaving}
                                className={inputClass}
                            >
                                <option value="">Select a workout plan</option>
                                {activePlans.map((plan) => (
                                    <option key={plan.id} value={plan.id}>
                                        {plan.name}
                                    </option>
                                ))}
                            </select>
                            {errors.workoutPlanId && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.workoutPlanId}
                                </p>
                            )}
                            {!isEditing && activePlans.length === 0 && (
                                <p className="mt-1 text-xs text-amber-600">
                                    No active workout plans with exercises and an assigned trainer are available.
                                </p>
                            )}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Scheduled Date *
                            </label>
                            <input
                                type="date"
                                min={getTodayDate()}
                                value={scheduledDate}
                                onChange={(event) => {
                                    setScheduledDate(event.target.value);
                                    setErrors((current) => ({
                                        ...current,
                                        scheduledDate: "",
                                    }));
                                }}
                                disabled={isSaving}
                                className={inputClass}
                            />
                            {errors.scheduledDate && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.scheduledDate}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Assigned Trainer
                            </label>
                            <div className="mt-1.5 flex h-10 items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700">
                                <UserRound size={16} className="text-gray-400" />
                                {isEditing
                                    ? existingAssignment?.trainerName
                                    : selectedPlan?.assignedTrainer || "Select a workout plan first"}
                            </div>
                            <p className="mt-1 text-xs text-gray-500">
                                Trainer is automatically taken from the selected workout plan.
                            </p>
                        </div>
                    </div>
                </section>

                {selectedPlan && !isEditing && (
                    <section className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-5">
                        <div className="flex items-center gap-2">
                            <Dumbbell size={18} className="text-emerald-700" />
                            <h2 className="font-semibold text-gray-900">
                                Selected Workout Plan
                            </h2>
                        </div>

                        <p className="mt-2 text-sm font-medium text-gray-800">
                            {selectedPlan.name}
                        </p>
                        <p className="mt-1 text-sm text-gray-600">
                            {selectedPlan.goal} · {selectedPlan.difficulty} ·{" "}
                            {selectedPlan.daysPerWeek} days per week
                        </p>
                        <p className="mt-2 text-xs text-gray-500">
                            {selectedPlan.exercises.length} exercise entries will be copied into this daily assignment.
                        </p>
                    </section>
                )}

                {isEditing && existingAssignment && (
                    <section className="rounded-xl border border-gray-200 bg-white p-5">
                        <h2 className="font-semibold text-gray-900">
                            Assignment Summary
                        </h2>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div>
                                <p className="text-xs text-gray-500">Member</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">
                                    {existingAssignment.memberName}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Workout Plan</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">
                                    {existingAssignment.workoutPlanName}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Trainer</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">
                                    {existingAssignment.trainerName}
                                </p>
                            </div>
                        </div>
                    </section>
                )}

                <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                    <label className={labelClass}>
                        Assignment Notes
                    </label>
                    <textarea
                        rows={4}
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                        disabled={isSaving}
                        placeholder="Add instructions or notes for this workout day..."
                        className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 disabled:bg-gray-50"
                    />
                </section>

                <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                    <Link to="/admin/daily-assignments">
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full sm:w-auto"
                            disabled={isSaving}
                        >
                            Cancel
                        </Button>
                    </Link>

                    <Button
                        type="submit"
                        className="w-full sm:w-auto"
                        loading={isSaving}
                        disabled={
                            isSaving ||
                            (!isEditing &&
                                (activeMembers.length === 0 ||
                                    activePlans.length === 0))
                        }
                    >
                        {isSaving
                            ? "Saving..."
                            : isEditing
                                ? "Save Changes"
                                : "Assign Workout"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
