
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import {
    useEffect,
    useState,
    type FormEvent,
    type ReactNode,
} from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Button, Input, Select, Textarea, useToast } from "../../UI";

import type {
    Exercise,
    ExerciseCategory,
    ExerciseDifficulty,
    ExerciseStatus,
    MuscleGroup,
} from "./exerciseTypes";
import { useExercises } from "./Provider/ExercisesProvider";

interface ExerciseFormData {
    name: string;
    category: ExerciseCategory;
    muscleGroup: MuscleGroup;
    difficulty: ExerciseDifficulty;
    equipment: string[];
    instructions: string[];
    description: string;
    duration: string;
    caloriesBurned: string;
    status: ExerciseStatus;
}

const initialForm: ExerciseFormData = {
    name: "",
    category: "Strength",
    muscleGroup: "Full Body",
    difficulty: "Beginner",
    equipment: [""],
    instructions: [""],
    description: "",
    duration: "",
    caloriesBurned: "",
    status: "Active",
};

const categoryOptions = [
    { label: "Strength", value: "Strength" },
    { label: "Cardio", value: "Cardio" },
    { label: "Flexibility", value: "Flexibility" },
    { label: "Balance", value: "Balance" },
    { label: "Functional", value: "Functional" },
];

const muscleGroupOptions = [
    { label: "Chest", value: "Chest" },
    { label: "Back", value: "Back" },
    { label: "Shoulders", value: "Shoulders" },
    { label: "Arms", value: "Arms" },
    { label: "Legs", value: "Legs" },
    { label: "Core", value: "Core" },
    { label: "Full Body", value: "Full Body" },
];

const difficultyOptions = [
    { label: "Beginner", value: "Beginner" },
    { label: "Intermediate", value: "Intermediate" },
    { label: "Advanced", value: "Advanced" },
];

function getApiErrorMessage(error: unknown): string {
    if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
    ) {
        const response = (
            error as {
                response?: {
                    data?: Record<string, unknown>;
                };
            }
        ).response;

        const data = response?.data;

        if (data) {
            if (typeof data.detail === "string") {
                return data.detail;
            }

            if (typeof data.message === "string") {
                return data.message;
            }

            const firstError = Object.values(data).find(
                (value) =>
                    typeof value === "string" ||
                    (Array.isArray(value) && value.length > 0)
            );

            if (typeof firstError === "string") {
                return firstError;
            }

            if (Array.isArray(firstError)) {
                return String(firstError[0]);
            }
        }
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Something went wrong. Please try again.";
}

export default function ExerciseForm() {
    const navigate = useNavigate();
    const { exerciseId } = useParams();
    const { showToast } = useToast();

    const {
        isLoading,
        error: loadError,
        getExercise,
        addExercise,
        updateExercise,
        refreshExercises,
    } = useExercises();

    const existingExercise = exerciseId
        ? getExercise(exerciseId)
        : undefined;

    const isEditing = Boolean(exerciseId);

    const [form, setForm] =
        useState<ExerciseFormData>(initialForm);

    const [errors, setErrors] =
        useState<Record<string, string>>({});

    const [isSaving, setIsSaving] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    useEffect(() => {
        if (!existingExercise) return;

        setForm({
            name: existingExercise.name,
            category: existingExercise.category,
            muscleGroup: existingExercise.muscleGroup,
            difficulty: existingExercise.difficulty,
            equipment: existingExercise.equipment.length
                ? [...existingExercise.equipment]
                : [""],
            instructions: existingExercise.instructions.length
                ? [...existingExercise.instructions]
                : [""],
            description: existingExercise.description,
            duration: String(existingExercise.duration),
            caloriesBurned: String(existingExercise.caloriesBurned),
            status: existingExercise.status,
        });
    }, [existingExercise]);

    const updateField = <K extends keyof ExerciseFormData>(
        field: K,
        value: ExerciseFormData[K]
    ) => {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));

        setErrors((current) => ({
            ...current,
            [field]: "",
        }));

        setApiError(null);
    };

    const updateArrayItem = (
        field: "equipment" | "instructions",
        index: number,
        value: string
    ) => {
        setForm((current) => {
            const updated = [...current[field]];
            updated[index] = value;

            return {
                ...current,
                [field]: updated,
            };
        });

        setApiError(null);
    };

    const addArrayItem = (
        field: "equipment" | "instructions"
    ) => {
        setForm((current) => ({
            ...current,
            [field]: [...current[field], ""],
        }));
    };

    const removeArrayItem = (
        field: "equipment" | "instructions",
        index: number
    ) => {
        setForm((current) => {
            const updated = current[field].filter(
                (_, itemIndex) => itemIndex !== index
            );

            return {
                ...current,
                [field]: updated.length ? updated : [""],
            };
        });
    };

    const validate = () => {
        const nextErrors: Record<string, string> = {};

        if (!form.name.trim()) {
            nextErrors.name = "Exercise name is required.";
        }

        if (!form.description.trim()) {
            nextErrors.description = "Description is required.";
        }

        if (!form.duration || Number(form.duration) <= 0) {
            nextErrors.duration =
                "Enter a duration greater than zero.";
        }

        if (
            form.caloriesBurned === "" ||
            Number(form.caloriesBurned) < 0 ||
            !Number.isFinite(Number(form.caloriesBurned))
        ) {
            nextErrors.caloriesBurned =
                "Enter a valid calorie estimate.";
        }

        if (!form.instructions.some((item) => item.trim())) {
            nextErrors.instructions =
                "Add at least one instruction.";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!validate() || isSaving) return;

        setIsSaving(true);
        setApiError(null);

        const exerciseData = {
            name: form.name.trim(),
            category: form.category,
            muscleGroup: form.muscleGroup,
            difficulty: form.difficulty,
            equipment: form.equipment
                .map((item) => item.trim())
                .filter(Boolean),
            instructions: form.instructions
                .map((item) => item.trim())
                .filter(Boolean),
            description: form.description.trim(),
            duration: Number(form.duration),
            caloriesBurned: Number(form.caloriesBurned),
            status: form.status,
        };

        try {
            if (existingExercise) {
                const exercise: Exercise = {
                    ...exerciseData,
                    id: existingExercise.id,
                    createdAt: existingExercise.createdAt,
                };

                await updateExercise(exercise);

                showToast({
                    title: "Exercise updated",
                    message: `${form.name} has been updated successfully.`,
                    variant: "success",
                });

                navigate(`/admin/exercises/${exerciseId}`);
            } else {
                await addExercise(exerciseData);

                showToast({
                    title: "Exercise created",
                    message: `${form.name} has been added successfully.`,
                    variant: "success",
                });

                navigate("/admin/exercises");
            }
        } catch (error) {
            setApiError(getApiErrorMessage(error));
        } finally {
            setIsSaving(false);
        }
    };

    if (isEditing && isLoading && !existingExercise) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                <p className="text-sm text-gray-500">
                    Loading exercise information...
                </p>
            </div>
        );
    }

    if (isEditing && !existingExercise && loadError) {
        return (
            <div className="space-y-5">
                <Button
                    variant="ghost"
                    leftIcon={<ArrowLeft size={17} />}
                    onClick={() => navigate("/admin/exercises")}
                >
                    Back to Exercises
                </Button>

                <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Unable to load exercise
                    </h2>

                    <p className="mt-1 text-sm text-red-600">
                        {loadError}
                    </p>

                    <Button
                        className="mt-5"
                        onClick={() => void refreshExercises()}
                    >
                        Try Again
                    </Button>
                </div>
            </div>
        );
    }

    if (isEditing && !existingExercise && !isLoading) {
        return (
            <div className="space-y-5">
                <Button
                    variant="ghost"
                    leftIcon={<ArrowLeft size={17} />}
                    onClick={() => navigate("/admin/exercises")}
                >
                    Back to Exercises
                </Button>

                <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Exercise not found
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        The exercise you're trying to edit does not exist.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex items-center gap-3">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/admin/exercises")}
                    leftIcon={<ArrowLeft size={17} />}
                >
                    Back
                </Button>

                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        {isEditing ? "Edit Exercise" : "Add Exercise"}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        {isEditing
                            ? "Update exercise information and instructions."
                            : "Add a new exercise to your exercise library."}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {apiError && (
                    <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                        {apiError}
                    </div>
                )}

                {/* Basic information */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5">
                        <h2 className="font-semibold text-gray-900">
                            Basic Information
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Enter the exercise name and classification.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <Field label="Exercise Name" error={errors.name}>
                            <Input
                                value={form.name}
                                onChange={(event) =>
                                    updateField("name", event.target.value)
                                }
                                placeholder="e.g. Dumbbell Bench Press"
                            />
                        </Field>

                        <Field label="Category">
                            <Select
                                value={form.category}
                                onChange={(event) =>
                                    updateField(
                                        "category",
                                        event.target.value as ExerciseCategory
                                    )
                                }
                                options={categoryOptions}
                            />
                        </Field>

                        <Field label="Muscle Group">
                            <Select
                                value={form.muscleGroup}
                                onChange={(event) =>
                                    updateField(
                                        "muscleGroup",
                                        event.target.value as MuscleGroup
                                    )
                                }
                                options={muscleGroupOptions}
                            />
                        </Field>

                        <Field label="Difficulty Level">
                            <Select
                                value={form.difficulty}
                                onChange={(event) =>
                                    updateField(
                                        "difficulty",
                                        event.target.value as ExerciseDifficulty
                                    )
                                }
                                options={difficultyOptions}
                            />
                        </Field>

                        <Field
                            label="Duration (Minutes)"
                            error={errors.duration}
                        >
                            <Input
                                type="number"
                                min="1"
                                value={form.duration}
                                onChange={(event) =>
                                    updateField("duration", event.target.value)
                                }
                                placeholder="e.g. 10"
                            />
                        </Field>

                        <Field
                            label="Estimated Calories Burned"
                            error={errors.caloriesBurned}
                        >
                            <Input
                                type="number"
                                min="0"
                                value={form.caloriesBurned}
                                onChange={(event) =>
                                    updateField(
                                        "caloriesBurned",
                                        event.target.value
                                    )
                                }
                                placeholder="e.g. 50"
                            />
                        </Field>

                        <Field label="Status">
                            <Select
                                value={form.status}
                                onChange={(event) =>
                                    updateField(
                                        "status",
                                        event.target.value as ExerciseStatus
                                    )
                                }
                                options={[
                                    { label: "Active", value: "Active" },
                                    { label: "Inactive", value: "Inactive" },
                                ]}
                            />
                        </Field>
                    </div>

                    <div className="mt-5">
                        <Field
                            label="Description"
                            error={errors.description}
                        >
                            <Textarea
                                value={form.description}
                                onChange={(event) =>
                                    updateField(
                                        "description",
                                        event.target.value
                                    )
                                }
                                placeholder="Describe the exercise and its purpose..."
                                rows={4}
                            />
                        </Field>
                    </div>
                </section>

                {/* Equipment */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5 flex items-center justify-between gap-4">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Required Equipment
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Add the equipment needed for this exercise.
                            </p>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addArrayItem("equipment")}
                            leftIcon={<Plus size={15} />}
                        >
                            Add Equipment
                        </Button>
                    </div>

                    <div className="space-y-3">
                        {form.equipment.map((item, index) => (
                            <div
                                key={index}
                                className="flex gap-2"
                            >
                                <Input
                                    value={item}
                                    onChange={(event) =>
                                        updateArrayItem(
                                            "equipment",
                                            index,
                                            event.target.value
                                        )
                                    }
                                    placeholder="e.g. Dumbbells"
                                />

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    aria-label="Remove equipment"
                                    onClick={() =>
                                        removeArrayItem("equipment", index)
                                    }
                                    className="shrink-0 text-red-600 hover:bg-red-50"
                                    leftIcon={<Trash2 size={16} />}
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Instructions */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5 flex items-center justify-between gap-4">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Exercise Instructions
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Add the steps in the order they should be performed.
                            </p>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addArrayItem("instructions")}
                            leftIcon={<Plus size={15} />}
                        >
                            Add Step
                        </Button>
                    </div>

                    <div className="space-y-3">
                        {form.instructions.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3"
                            >
                                <span className="mt-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-semibold text-emerald-700">
                                    {index + 1}
                                </span>

                                <div className="flex-1">
                                    <Input
                                        value={item}
                                        onChange={(event) =>
                                            updateArrayItem(
                                                "instructions",
                                                index,
                                                event.target.value
                                            )
                                        }
                                        placeholder={`Step ${index + 1}`}
                                    />
                                </div>

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    aria-label="Remove instruction"
                                    onClick={() =>
                                        removeArrayItem(
                                            "instructions",
                                            index
                                        )
                                    }
                                    className="shrink-0 text-red-600 hover:bg-red-50"
                                    leftIcon={<Trash2 size={16} />}
                                />
                            </div>
                        ))}
                    </div>

                    {errors.instructions && (
                        <p className="mt-2 text-xs text-red-600">
                            {errors.instructions}
                        </p>
                    )}
                </section>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate("/admin/exercises")}
                        disabled={isSaving}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        loading={isSaving}
                        disabled={isSaving}
                    >
                        {isEditing ? "Update Exercise" : "Create Exercise"}
                    </Button>
                </div>
            </form>
        </div>
    );
}

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                {label}
            </label>

            {children}

            {error && (
                <p className="mt-1 text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
