
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Plus,
    Trash2,
    Dumbbell,
} from "lucide-react";

import { Button, useToast } from "../../UI";

import { useWorkoutPlans } from "./Provider/WorkoutPlansProvider";
import { useTrainers } from "../Trainers/Provider/TrainersProvider";
import { useExercises } from "../Exercises/Provider/ExercisesProvider";

import { getApiErrorMessage } from "../../../Services/api/getApiErrorMessage";

import type {
    WorkoutDifficulty,
    WorkoutExercise,
    WorkoutGoal,
    WorkoutPlanFormData,
    WorkoutPlanStatus,
} from "./workoutPlanTypes";

const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

const emptyExercise = (): WorkoutExercise => ({
    id: `EX-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    exerciseId: "",
    exerciseName: "",
    sets: 3,
    reps: "10-12",
    rest: 60,
    day: "Monday",
});

const initialForm: WorkoutPlanFormData = {
    name: "",
    description: "",
    goal: "General Fitness",
    difficulty: "Beginner",
    durationWeeks: 4,
    daysPerWeek: 3,
    assignedTrainer: "",
    assignedTrainerId: "",
    exercises: [emptyExercise()],
    status: "Active",
};

const inputClass =
    "mt-1.5 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10";

const labelClass = "text-sm font-medium text-gray-700";

export default function WorkoutPlanForm() {
    const navigate = useNavigate();
    const { planId } = useParams();

    const {
        isLoading: plansLoading,
        error: plansError,
        addPlan,
        updatePlan,
        getPlan,
        refreshPlans,
    } = useWorkoutPlans();

    const {
        trainers,
        isLoading: trainersLoading,
        error: trainersError,
        refreshTrainers,
    } = useTrainers();

    const {
        exercises,
        isLoading: exercisesLoading,
        error: exercisesError,
        refreshExercises,
    } = useExercises();

    const { showToast } = useToast();

    const isEditing = Boolean(planId);

    const [form, setForm] = useState<WorkoutPlanFormData>(initialForm);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);

    const existingPlan = planId ? getPlan(planId) : undefined;

    // --------------------------------------------------
    // Load existing workout plan
    // --------------------------------------------------

    useEffect(() => {
        if (planId && existingPlan) {
            const {
                id,
                createdAt,
                ...formData
            } = existingPlan;

            setForm({
                ...formData,
                assignedTrainerId: existingPlan.assignedTrainerId ?? "",
                exercises: existingPlan.exercises.map((exercise) => ({
                    ...exercise,
                    exerciseId: exercise.exerciseId ?? "",
                })),
            });
        }
    }, [planId, existingPlan]);

    // --------------------------------------------------
    // Update form fields
    // --------------------------------------------------

    const updateField = <K extends keyof WorkoutPlanFormData>(
        field: K,
        value: WorkoutPlanFormData[K]
    ) => {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));

        setErrors((current) => ({
            ...current,
            [field]: "",
        }));
    };

    // --------------------------------------------------
    // Update exercise fields
    // --------------------------------------------------

    const updateExercise = (
        id: string,
        field: keyof WorkoutExercise,
        value: string | number
    ) => {
        setForm((current) => ({
            ...current,
            exercises: current.exercises.map((exercise) =>
                exercise.id === id
                    ? { ...exercise, [field]: value }
                    : exercise
            ),
        }));

        setErrors((current) => ({
            ...current,
            exercises: "",
        }));
    };

    // --------------------------------------------------
    // Select exercise from database
    // --------------------------------------------------

    const handleExerciseChange = (
        exerciseRowId: string,
        selectedExerciseId: string
    ) => {
        const selectedExercise = exercises.find(
            (exercise) => exercise.id === selectedExerciseId
        );

        setForm((current) => ({
            ...current,
            exercises: current.exercises.map((exercise) =>
                exercise.id === exerciseRowId
                    ? {
                        ...exercise,
                        exerciseId: selectedExerciseId,
                        exerciseName: selectedExercise?.name ?? "",
                    }
                    : exercise
            ),
        }));

        setErrors((current) => ({
            ...current,
            exercises: "",
        }));
    };

    // --------------------------------------------------
    // Select trainer from database
    // --------------------------------------------------

    const handleTrainerChange = (trainerId: string) => {
        const selectedTrainer = trainers.find(
            (trainer) => trainer.id === trainerId
        );

        setForm((current) => ({
            ...current,
            assignedTrainerId: trainerId,
            assignedTrainer: selectedTrainer?.name ?? "",
        }));

        setErrors((current) => ({
            ...current,
            assignedTrainerId: "",
        }));
    };

    // --------------------------------------------------
    // Add exercise
    // --------------------------------------------------

    const addExercise = () => {
        setForm((current) => ({
            ...current,
            exercises: [
                ...current.exercises,
                emptyExercise(),
            ],
        }));
    };

    // --------------------------------------------------
    // Remove exercise
    // --------------------------------------------------

    const removeExercise = (id: string) => {
        setForm((current) => ({
            ...current,
            exercises: current.exercises.filter(
                (exercise) => exercise.id !== id
            ),
        }));

        setErrors((current) => ({
            ...current,
            exercises: "",
        }));
    };

    // --------------------------------------------------
    // Validation
    // --------------------------------------------------

    const validate = () => {
        const nextErrors: Record<string, string> = {};

        if (!form.name.trim()) {
            nextErrors.name = "Workout plan name is required.";
        }

        if (!form.assignedTrainerId) {
            nextErrors.assignedTrainerId = "Please select a trainer.";
        }

        if (
            form.assignedTrainerId &&
            !trainers.some(
                (trainer) =>
                    trainer.id === form.assignedTrainerId &&
                    trainer.status === "Active"
            )
        ) {
            nextErrors.assignedTrainerId =
                "Please select an active trainer.";
        }

        if (form.durationWeeks < 1 || form.durationWeeks > 52) {
            nextErrors.durationWeeks =
                "Duration must be between 1 and 52 weeks.";
        }

        if (form.daysPerWeek < 1 || form.daysPerWeek > 7) {
            nextErrors.daysPerWeek =
                "Choose between 1 and 7 days per week.";
        }

        if (form.exercises.length === 0) {
            nextErrors.exercises = "Add at least one exercise.";
        }

        const hasInvalidExercise = form.exercises.some(
            (exercise) =>
                !exercise.exerciseId ||
                !exercises.some(
                    (item) =>
                        item.id === exercise.exerciseId &&
                        item.status === "Active"
                )
        );

        if (hasInvalidExercise) {
            nextErrors.exercises =
                "Select an active exercise for every exercise row.";
        }

        const hasInvalidSets = form.exercises.some(
            (exercise) => exercise.sets < 1
        );

        if (hasInvalidSets) {
            nextErrors.exercises =
                "Every exercise must have at least one set.";
        }

        const hasInvalidReps = form.exercises.some(
            (exercise) => !exercise.reps.trim()
        );

        if (hasInvalidReps) {
            nextErrors.exercises =
                "Enter reps or duration for every exercise.";
        }

        const hasInvalidRest = form.exercises.some(
            (exercise) => exercise.rest < 0
        );

        if (hasInvalidRest) {
            nextErrors.exercises =
                "Rest time cannot be negative.";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    // --------------------------------------------------
    // Submit form
    // --------------------------------------------------

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!validate()) {
            showToast({
                title: "Check the form",
                message: "Please complete the required fields before saving.",
                variant: "warning",
            });

            return;
        }

        setIsSaving(true);

        try {
            if (isEditing && planId) {
                await updatePlan(planId, form);

                showToast({
                    title: "Workout plan updated",
                    message: `${form.name} has been updated successfully.`,
                    variant: "success",
                });
            } else {
                await addPlan(form);

                showToast({
                    title: "Workout plan created",
                    message: `${form.name} has been created successfully.`,
                    variant: "success",
                });
            }

            navigate("/admin/workout-plans");
        } catch (err) {
            showToast({
                title: "Unable to save workout plan",
                message: getApiErrorMessage(err),
                variant: "error",
            });
        } finally {
            setIsSaving(false);
        }
    };

    // --------------------------------------------------
    // Loading state for edit
    // --------------------------------------------------

    if (isEditing && plansLoading) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <p className="text-sm text-gray-500">
                    Loading workout plan...
                </p>
            </div>
        );
    }

    // --------------------------------------------------
    // Loading error for edit
    // --------------------------------------------------

    if (isEditing && plansError) {
        return (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Unable to load workout plan
                </h2>

                <p className="mt-2 text-sm text-red-600">
                    {plansError}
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
    // Workout plan not found
    // --------------------------------------------------

    if (isEditing && !existingPlan) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Workout plan not found
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    This workout plan may have been deleted or does not exist.
                </p>

                <Link
                    to="/admin/workout-plans"
                    className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700"
                >
                    Back to workout plans
                </Link>
            </div>
        );
    }

    // --------------------------------------------------
    // Render form
    // --------------------------------------------------

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div>
                <Link
                    to="/admin/workout-plans"
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
                >
                    <ArrowLeft size={17} />
                    Back to Workout Plans
                </Link>

                <h1 className="text-2xl font-semibold text-gray-900">
                    {isEditing ? "Edit Workout Plan" : "Create Workout Plan"}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    {isEditing
                        ? "Update the workout program and its exercises."
                        : "Create a workout program with goals, schedule, and exercises."}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}

                <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                    <div className="mb-5">
                        <h2 className="font-semibold text-gray-900">
                            Basic Information
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Enter the main details of this workout plan.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Workout Plan Name *
                            </label>

                            <input
                                value={form.name}
                                onChange={(e) =>
                                    updateField("name", e.target.value)
                                }
                                placeholder="e.g. Beginner Full Body"
                                className={inputClass}
                            />

                            {errors.name && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Description
                            </label>

                            <textarea
                                rows={3}
                                value={form.description}
                                onChange={(e) =>
                                    updateField("description", e.target.value)
                                }
                                placeholder="Describe the purpose and focus of this workout plan..."
                                className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Workout Goal *
                            </label>

                            <select
                                value={form.goal}
                                onChange={(e) =>
                                    updateField(
                                        "goal",
                                        e.target.value as WorkoutGoal
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="General Fitness">General Fitness</option>
                                <option value="Weight Loss">Weight Loss</option>
                                <option value="Muscle Building">Muscle Building</option>
                                <option value="Strength">Strength</option>
                                <option value="Flexibility">Flexibility</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Difficulty Level *
                            </label>

                            <select
                                value={form.difficulty}
                                onChange={(e) =>
                                    updateField(
                                        "difficulty",
                                        e.target.value as WorkoutDifficulty
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Duration (Weeks) *
                            </label>

                            <input
                                type="number"
                                min="1"
                                max="52"
                                value={form.durationWeeks}
                                onChange={(e) =>
                                    updateField(
                                        "durationWeeks",
                                        Number(e.target.value)
                                    )
                                }
                                className={inputClass}
                            />

                            {errors.durationWeeks && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.durationWeeks}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Days Per Week *
                            </label>

                            <input
                                type="number"
                                min="1"
                                max="7"
                                value={form.daysPerWeek}
                                onChange={(e) =>
                                    updateField(
                                        "daysPerWeek",
                                        Number(e.target.value)
                                    )
                                }
                                className={inputClass}
                            />

                            {errors.daysPerWeek && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.daysPerWeek}
                                </p>
                            )}
                        </div>

                        {/* Trainer Dropdown */}

                        <div>
                            <label className={labelClass}>
                                Assigned Trainer *
                            </label>

                            <select
                                value={form.assignedTrainerId ?? ""}
                                onChange={(e) =>
                                    handleTrainerChange(e.target.value)
                                }
                                disabled={trainersLoading || isSaving}
                                className={inputClass}
                            >
                                <option value="">
                                    {trainersLoading
                                        ? "Loading trainers..."
                                        : "Select a trainer"}
                                </option>

                                {trainers
                                    .filter(
                                        (trainer) =>
                                            trainer.status === "Active"
                                    )
                                    .map((trainer) => (
                                        <option
                                            key={trainer.id}
                                            value={trainer.id}
                                        >
                                            {trainer.name}
                                        </option>
                                    ))}
                            </select>

                            {trainersError && (
                                <div className="mt-1">
                                    <p className="text-xs text-red-600">
                                        {trainersError}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => void refreshTrainers()}
                                        className="mt-1 text-xs font-medium text-emerald-600 hover:text-emerald-700"
                                    >
                                        Retry loading trainers
                                    </button>
                                </div>
                            )}

                            {errors.assignedTrainerId && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.assignedTrainerId}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Status
                            </label>

                            <select
                                value={form.status}
                                onChange={(e) =>
                                    updateField(
                                        "status",
                                        e.target.value as WorkoutPlanStatus
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* Workout Exercises */}

                <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Workout Exercises
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Add exercises and configure their workout details.
                            </p>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={addExercise}
                        >
                            <Plus size={16} />
                            Add Exercise
                        </Button>
                    </div>

                    {errors.exercises && (
                        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                            {errors.exercises}
                        </p>
                    )}

                    {exercisesError && (
                        <div className="mb-4 rounded-lg bg-red-50 p-3">
                            <p className="text-sm text-red-600">
                                Unable to load exercises: {exercisesError}
                            </p>

                            <button
                                type="button"
                                onClick={() => void refreshExercises()}
                                className="mt-1 text-xs font-medium text-emerald-600 hover:text-emerald-700"
                            >
                                Retry loading exercises
                            </button>
                        </div>
                    )}

                    <div className="space-y-4">
                        {form.exercises.map((exercise, index) => (
                            <div
                                key={exercise.id}
                                className="rounded-xl border border-gray-200 bg-gray-50/60 p-4"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                            <Dumbbell size={16} />
                                        </div>

                                        <span className="text-sm font-semibold text-gray-800">
                                            Exercise {index + 1}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeExercise(exercise.id)
                                        }
                                        disabled={
                                            form.exercises.length === 1 ||
                                            isSaving
                                        }
                                        title="Remove exercise"
                                        className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                                    {/* Exercise Dropdown */}

                                    <div className="sm:col-span-2 lg:col-span-2">
                                        <label className={labelClass}>
                                            Exercise Name *
                                        </label>

                                        <select
                                            value={exercise.exerciseId ?? ""}
                                            onChange={(e) =>
                                                handleExerciseChange(
                                                    exercise.id,
                                                    e.target.value
                                                )
                                            }
                                            disabled={
                                                exercisesLoading ||
                                                isSaving
                                            }
                                            className={inputClass}
                                        >
                                            <option value="">
                                                {exercisesLoading
                                                    ? "Loading exercises..."
                                                    : "Select an exercise"}
                                            </option>

                                            {exercises
                                                .filter(
                                                    (item) =>
                                                        item.status === "Active"
                                                )
                                                .map((item) => (
                                                    <option
                                                        key={item.id}
                                                        value={item.id}
                                                    >
                                                        {item.name}
                                                    </option>
                                                ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Workout Day
                                        </label>

                                        <select
                                            value={exercise.day}
                                            onChange={(e) =>
                                                updateExercise(
                                                    exercise.id,
                                                    "day",
                                                    e.target.value
                                                )
                                            }
                                            className={inputClass}
                                        >
                                            {days.map((day) => (
                                                <option key={day} value={day}>
                                                    {day}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Sets
                                        </label>

                                        <input
                                            type="number"
                                            min="1"
                                            value={exercise.sets}
                                            onChange={(e) =>
                                                updateExercise(
                                                    exercise.id,
                                                    "sets",
                                                    Math.max(
                                                        1,
                                                        Number(e.target.value)
                                                    )
                                                )
                                            }
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Reps / Duration
                                        </label>

                                        <input
                                            value={exercise.reps}
                                            onChange={(e) =>
                                                updateExercise(
                                                    exercise.id,
                                                    "reps",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="10-12"
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Rest (Seconds)
                                        </label>

                                        <input
                                            type="number"
                                            min="0"
                                            value={exercise.rest}
                                            onChange={(e) =>
                                                updateExercise(
                                                    exercise.id,
                                                    "rest",
                                                    Math.max(
                                                        0,
                                                        Number(e.target.value)
                                                    )
                                                )
                                            }
                                            className={inputClass}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Form Actions */}

                <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                    <Link to="/admin/workout-plans">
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
                            trainersLoading ||
                            exercisesLoading ||
                            Boolean(trainersError) ||
                            Boolean(exercisesError)
                        }
                    >
                        {isSaving
                            ? "Saving..."
                            : isEditing
                                ? "Save Changes"
                                : "Create Workout Plan"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
